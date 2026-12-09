import {
  BarChart3,
  FileText,
  Music2,
  PlusCircle,
  Save,
  Temple,
  Trash2,
  Upload,
  Users,
  type LucideIcon,
} from 'lucide-react';
import { type FormEvent, type ReactNode, useEffect, useState } from 'react';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getCountFromServer,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
} from 'firebase/firestore';
import { getDownloadURL, ref, uploadBytes } from 'firebase/storage';
import { useLanguage } from '../contexts/LanguageContext';
import { db, storage } from '../services/firebase';

type PublicationStatus = 'draft' | 'published';

interface Draft {
  id?: string;
  titleTe: string;
  titleEn: string;
  description: string;
  contentBody: string;
  category: string;
  type: string;
  author: string;
  tags: string;
  status: PublicationStatus;
  seoTitle: string;
  seoDescription: string;
  featuredImage: string;
  audioUrl: string;
}

const emptyDraft: Draft = {
  titleTe: '',
  titleEn: '',
  description: '',
  contentBody: '',
  category: '',
  type: 'article',
  author: 'DAIVA NAADAM Editorial',
  tags: '',
  status: 'draft',
  seoTitle: '',
  seoDescription: '',
  featuredImage: '',
  audioUrl: '',
};

const contentTypes = ['article', 'deity', 'stotram', 'mantra', 'song', 'temple', 'festival'];

const metricCards: { key: string; icon: LucideIcon }[] = [
  { key: 'users', icon: Users },
  { key: 'articles', icon: FileText },
  { key: 'stotrams', icon: FileText },
  { key: 'songs', icon: Music2 },
  { key: 'temples', icon: Temple },
  { key: 'newsletterSubscribers', icon: BarChart3 },
];

function collectionFor(type: string) {
  const collections: Record<string, string> = {
    deity: 'deities',
    stotram: 'stotrams',
    mantra: 'mantras',
    song: 'songs',
    temple: 'temples',
    festival: 'festivals',
    article: 'articles',
  };

  return collections[type] || 'articles';
}

export default function AdminPage() {
  const { text } = useLanguage();
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [draft, setDraft] = useState<Draft>(emptyDraft);
  const [recent, setRecent] = useState<Draft[]>([]);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [file, setFile] = useState<File | null>(null);

  useEffect(() => {
    if (!db) return;

    Promise.all(
      metricCards.map(async ({ key }) => {
        const snapshot = await getCountFromServer(collection(db, key));
        return [key, snapshot.data().count] as const;
      }),
    )
      .then((rows) => setCounts(Object.fromEntries(rows)))
      .catch(() => undefined);

    getDocs(query(collection(db, 'articles'), orderBy('updatedAt', 'desc'), limit(10)))
      .then((snapshot) => {
        const records = snapshot.docs.map((record) => {
          const data = record.data();
          const tagText = Array.isArray(data.tags) ? data.tags.join(', ') : String(data.tags || '');

          return {
            ...emptyDraft,
            ...data,
            id: record.id,
            tags: tagText,
            status: data.status === 'published' ? 'published' : 'draft',
          } as Draft;
        });

        setRecent(records);
      })
      .catch(() => undefined);
  }, []);

  function updateDraft(key: keyof Draft, value: string) {
    setDraft((current) => ({ ...current, [key]: value }));
  }

  async function uploadSelectedFile() {
    if (!file || !storage) return '';

    const safeName = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, '-')}`;
    const result = await uploadBytes(ref(storage, `content/${draft.type}/${safeName}`), file, {
      contentType: file.type,
    });

    return getDownloadURL(result.ref);
  }

  async function saveContent(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!db) {
      setMessage(text('Firebase కాన్ఫిగరేషన్ అవసరం.', 'Firebase configuration is required.'));
      return;
    }

    setBusy(true);
    setMessage('');

    try {
      const uploadedUrl = await uploadSelectedFile();
      const targetCollection = collectionFor(draft.type);
      const payload = {
        titleTe: draft.titleTe.trim(),
        titleEn: draft.titleEn.trim(),
        description: draft.description.trim(),
        contentBody: draft.contentBody.trim(),
        category: draft.category.trim(),
        type: draft.type,
        author: draft.author.trim(),
        tags: draft.tags
          .split(',')
          .map((tag) => tag.trim())
          .filter(Boolean),
        status: draft.status,
        seoTitle: draft.seoTitle.trim(),
        seoDescription: draft.seoDescription.trim(),
        featuredImage: uploadedUrl || draft.featuredImage.trim(),
        audioUrl: draft.audioUrl.trim(),
        updatedAt: serverTimestamp(),
        publishedAt: draft.status === 'published' ? serverTimestamp() : null,
      };

      if (draft.id) {
        await updateDoc(doc(db, targetCollection, draft.id), payload);
      } else {
        await addDoc(collection(db, targetCollection), {
          ...payload,
          createdAt: serverTimestamp(),
        });
      }

      setDraft(emptyDraft);
      setFile(null);
      setMessage(text('కంటెంట్ భద్రపరచబడింది.', 'Content saved.'));
    } catch {
      setMessage(
        text(
          'భద్రపరచలేకపోయాం. నియమాలు, కనెక్షన్ తనిఖీ చేయండి.',
          'Save failed. Check rules and connectivity.',
        ),
      );
    } finally {
      setBusy(false);
    }
  }

  async function deleteArticle(item: Draft) {
    if (!db || !item.id) return;
    if (!window.confirm('Delete this draft?')) return;

    await deleteDoc(doc(db, 'articles', item.id));
    setRecent((current) => current.filter((record) => record.id !== item.id));
  }

  return (
    <section className="page-shell">
      <div>
        <p className="eyebrow">SECURE CONTENT OPERATIONS</p>
        <h1 className="display-title">{text('అడ్మిన్ డ్యాష్‌బోర్డ్', 'Admin Dashboard')}</h1>
        <p className="muted mt-4 max-w-3xl">
          {text(
            'ప్రవేశం Firebase custom claim ద్వారా మాత్రమే. ఫ్రంట్‌ఎండ్ ఫీల్డ్ మార్చి ఎవరూ అడ్మిన్ కాలేరు.',
            'Access is granted only by a Firebase custom claim. No user can become an admin by editing a frontend field.',
          )}
        </p>
      </div>

      <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {metricCards.map(({ key, icon: Icon }) => (
          <div key={key} className="card p-5">
            <Icon className="text-saffron" size={20} />
            <p className="mt-4 text-2xl font-bold">{counts[key] ?? '–'}</p>
            <p className="muted mt-1 text-xs">{key}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 grid gap-8 xl:grid-cols-[1.35fr_.65fr]">
        <form onSubmit={saveContent} className="card p-6 sm:p-8">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-2xl font-bold">
              {draft.id ? text('కంటెంట్ సవరించండి', 'Edit content') : text('కొత్త కంటెంట్', 'New content')}
            </h2>
            <PlusCircle className="text-gold" />
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <Field label="Title in Telugu">
              <input className="field" required value={draft.titleTe} onChange={(event) => updateDraft('titleTe', event.target.value)} />
            </Field>

            <Field label="Title in English">
              <input className="field" required value={draft.titleEn} onChange={(event) => updateDraft('titleEn', event.target.value)} />
            </Field>

            <Field label="Content type">
              <select className="field" value={draft.type} onChange={(event) => updateDraft('type', event.target.value)}>
                {contentTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </Field>

            <Field label="Category">
              <input className="field" required value={draft.category} onChange={(event) => updateDraft('category', event.target.value)} />
            </Field>

            <div className="sm:col-span-2">
              <Field label="Description">
                <textarea
                  className="field min-h-24"
                  required
                  value={draft.description}
                  onChange={(event) => updateDraft('description', event.target.value)}
                />
              </Field>
            </div>

            <div className="sm:col-span-2">
              <Field label="Main content">
                <textarea
                  className="field min-h-56"
                  required
                  value={draft.contentBody}
                  onChange={(event) => updateDraft('contentBody', event.target.value)}
                />
              </Field>
            </div>

            <Field label="Author">
              <input className="field" value={draft.author} onChange={(event) => updateDraft('author', event.target.value)} />
            </Field>

            <Field label="Tags (comma-separated)">
              <input className="field" value={draft.tags} onChange={(event) => updateDraft('tags', event.target.value)} />
            </Field>

            <Field label="Publication status">
              <select
                className="field"
                value={draft.status}
                onChange={(event) => updateDraft('status', event.target.value as PublicationStatus)}
              >
                <option value="draft">draft</option>
                <option value="published">published</option>
              </select>
            </Field>

            <Field label="Featured image URL">
              <input
                className="field"
                type="url"
                value={draft.featuredImage}
                onChange={(event) => updateDraft('featuredImage', event.target.value)}
              />
            </Field>

            <Field label="Upload image or authorised audio">
              <label className="field flex cursor-pointer items-center gap-2">
                <Upload size={17} />
                <span className="truncate">{file?.name || 'Choose file'}</span>
                <input
                  className="sr-only"
                  type="file"
                  accept="image/*,audio/*"
                  onChange={(event) => setFile(event.target.files?.[0] || null)}
                />
              </label>
            </Field>

            <Field label="Authorised audio URL">
              <input className="field" type="url" value={draft.audioUrl} onChange={(event) => updateDraft('audioUrl', event.target.value)} />
            </Field>

            <Field label="SEO title">
              <input className="field" maxLength={65} value={draft.seoTitle} onChange={(event) => updateDraft('seoTitle', event.target.value)} />
            </Field>

            <Field label="SEO description">
              <textarea
                className="field min-h-24"
                maxLength={165}
                value={draft.seoDescription}
                onChange={(event) => updateDraft('seoDescription', event.target.value)}
              />
            </Field>
          </div>

          {message ? (
            <p className="mt-5 text-sm" role="status">
              {message}
            </p>
          ) : null}

          <button className="btn-primary mt-6" disabled={busy}>
            <Save size={17} />
            {busy ? text('భద్రపరుస్తోంది…', 'Saving…') : text('భద్రపరచండి', 'Save content')}
          </button>
        </form>

        <aside className="card h-fit p-6">
          <h2 className="text-xl font-bold">{text('ఇటీవలి వ్యాసాలు', 'Recent articles')}</h2>
          <div className="mt-5 space-y-3">
            {recent.length ? (
              recent.map((item) => (
                <div key={item.id} className="rounded-2xl border border-gold/20 p-4">
                  <p className="font-semibold">{item.titleEn || item.titleTe}</p>
                  <p className="muted mt-1 text-xs">{item.status}</p>
                  <div className="mt-3 flex gap-3">
                    <button className="text-xs font-semibold text-saffron" type="button" onClick={() => setDraft(item)}>
                      Edit
                    </button>
                    <button className="text-xs font-semibold text-red-700" type="button" onClick={() => deleteArticle(item)}>
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <p className="muted text-sm">
                {text('ప్రచురించిన Firebase కంటెంట్ ఇంకా లేదు.', 'No Firebase content has been published yet.')}
              </p>
            )}
          </div>
        </aside>
      </div>
    </section>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label>
      <span className="mb-2 block text-sm font-semibold">{label}</span>
      {children}
    </label>
  );
}
