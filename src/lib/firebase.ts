import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocFromServer,
  getFirestore,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  type Timestamp,
  updateDoc,
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

export const OWNER_EMAIL = 'krishsarraf70@gmail.com';

export const CONTACT_LIMITS = {
  nameMax: 100,
  emailMin: 5,
  emailMax: 160,
  subjectMax: 160,
  messageMax: 2000,
  emailPattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
} as const;

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (
      error instanceof Error &&
      error.message.includes('the client is offline')
    ) {
      console.error('Please check your Firebase configuration.');
    }
  }
}

void testConnection();

export type ContactSource = 'footer_form' | 'hire_modal';
export type ContactStatus = 'new' | 'read' | 'replied';

export interface ContactMessageInput {
  name: string;
  email: string;
  subject: string;
  message: string;
  source: ContactSource;
}

export interface ContactMessageRecord {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  source: ContactSource;
  status: ContactStatus;
  createdAt: Timestamp | null;
}

export async function submitContactMessage(
  input: ContactMessageInput
): Promise<string> {
  const name = input.name.trim().slice(0, CONTACT_LIMITS.nameMax);
  const email = input.email.trim().slice(0, CONTACT_LIMITS.emailMax);
  const subject = input.subject.trim().slice(0, CONTACT_LIMITS.subjectMax);
  const message = input.message.trim().slice(0, CONTACT_LIMITS.messageMax);

  if (!name) {
    throw new Error('Please enter your name.');
  }
  if (
    email.length < CONTACT_LIMITS.emailMin ||
    !CONTACT_LIMITS.emailPattern.test(email)
  ) {
    throw new Error('Please enter a valid email address.');
  }
  if (!subject) {
    throw new Error('Please enter a subject.');
  }
  if (!message) {
    throw new Error('Please enter a message.');
  }

  const path = 'contactMessages';
  try {
    const docRef = await addDoc(collection(db, path), {
      name,
      email,
      subject,
      message,
      source: input.source,
      status: 'new' as ContactStatus,
      createdAt: serverTimestamp(),
    });
    void fetch('/api/inquiries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        id: docRef.id,
        name,
        email,
        subject,
        message,
        source: input.source,
      }),
    }).catch(() => {});
    return docRef.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export function subscribeContactMessages(
  onData: (messages: ContactMessageRecord[]) => void,
  onError: (error: Error) => void
) {
  const path = 'contactMessages';
  const q = query(collection(db, path), orderBy('createdAt', 'desc'));

  return onSnapshot(
    q,
    (snapshot) => {
      const items: ContactMessageRecord[] = snapshot.docs.map((docSnap) => {
        const data = docSnap.data();
        return {
          id: docSnap.id,
          name: String(data.name ?? ''),
          email: String(data.email ?? ''),
          subject: String(data.subject ?? ''),
          message: String(data.message ?? ''),
          source:
            data.source === 'hire_modal' ? 'hire_modal' : 'footer_form',
          status:
            data.status === 'read' || data.status === 'replied'
              ? data.status
              : 'new',
          createdAt: (data.createdAt as Timestamp | null) ?? null,
        };
      });
      onData(items);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, path);
      } catch (wrapped) {
        onError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  );
}

export async function updateContactMessageStatus(
  id: string,
  status: ContactStatus
): Promise<void> {
  const path = `contactMessages/${id}`;
  try {
    await updateDoc(doc(db, 'contactMessages', id), { status });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteContactMessage(id: string): Promise<void> {
  const path = `contactMessages/${id}`;
  try {
    await deleteDoc(doc(db, 'contactMessages', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
