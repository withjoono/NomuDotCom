import {
  collection,
  doc,
  addDoc,
  getDoc,
  getDocs,
  updateDoc,
  query,
  where,
  orderBy,
  limit,
  Timestamp,
  serverTimestamp,
} from 'firebase/firestore'
import { db } from './config'
import type { EstimateResult } from '@/types/estimate'

// 타입 정의
export interface EstimateDocument {
  estimateNumber: string
  projectType: string
  designTier: string
  urgency: string
  maintenance: string
  hosting: string
  features: string[]
  subtotal: number
  total: number
  vat: number
  totalDays: number
  status: 'draft' | 'sent' | 'accepted' | 'rejected'
  clientInfo?: {
    companyName?: string
    contactName: string
    email: string
    phone?: string
    projectName?: string
  }
  createdAt: Timestamp
  updatedAt: Timestamp
}

export interface ConversationMessage {
  role: 'user' | 'assistant'
  content: string
  createdAt: Timestamp
  metadata?: {
    suggestedFeatures?: string[]
    confidence?: number
  }
}

export interface ConversationDocument {
  sessionId: string
  estimateId?: string
  createdAt: Timestamp
  updatedAt: Timestamp
}

// 견적 저장
export async function saveEstimate(result: EstimateResult): Promise<string> {
  if (!db) throw new Error('Firestore not initialized')

  // features를 string[] 형태로 변환 (categoryId.featureId 형식)
  const featureIds = result.input.features.map(f => `${f.categoryId}.${f.featureId}`)

  const estimateData: Omit<EstimateDocument, 'createdAt' | 'updatedAt'> = {
    estimateNumber: result.estimateNumber || `EST-${Date.now()}`,
    projectType: result.input.projectType,
    designTier: result.input.designTier,
    urgency: result.input.urgency,
    maintenance: result.input.maintenance,
    hosting: result.input.hosting,
    features: featureIds,
    subtotal: result.breakdown.subtotal,
    total: result.breakdown.total,
    vat: result.breakdown.vat,
    totalDays: result.timeline.totalDays,
    status: 'draft',
    clientInfo: result.input.clientInfo,
  }

  const docRef = await addDoc(collection(db, 'estimates'), {
    ...estimateData,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  })

  return docRef.id
}

// 견적 조회
export async function getEstimate(id: string): Promise<EstimateDocument | null> {
  if (!db) throw new Error('Firestore not initialized')

  const docRef = doc(db, 'estimates', id)
  const docSnap = await getDoc(docRef)

  if (docSnap.exists()) {
    return docSnap.data() as EstimateDocument
  }
  return null
}

// 최근 견적 목록 조회
export async function getRecentEstimates(limitCount: number = 10): Promise<EstimateDocument[]> {
  if (!db) throw new Error('Firestore not initialized')

  const q = query(
    collection(db, 'estimates'),
    orderBy('createdAt', 'desc'),
    limit(limitCount)
  )

  const querySnapshot = await getDocs(q)
  return querySnapshot.docs.map(d => d.data() as EstimateDocument)
}

// 유사 견적 검색 (프로젝트 타입 기준)
export async function getSimilarEstimates(
  projectType: string,
  limitCount: number = 5
): Promise<EstimateDocument[]> {
  if (!db) throw new Error('Firestore not initialized')

  const q = query(
    collection(db, 'estimates'),
    where('projectType', '==', projectType),
    where('status', '==', 'accepted'),
    orderBy('createdAt', 'desc'),
    limit(limitCount)
  )

  const querySnapshot = await getDocs(q)
  return querySnapshot.docs.map(d => d.data() as EstimateDocument)
}

// 대화 세션 생성
export async function createConversation(sessionId: string): Promise<string> {
  if (!db) throw new Error('Firestore not initialized')

  const docRef = await addDoc(collection(db, 'conversations'), {
    sessionId,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  })

  return docRef.id
}

// 대화 메시지 추가
export async function addMessage(
  conversationId: string,
  message: Omit<ConversationMessage, 'createdAt'>
): Promise<string> {
  if (!db) throw new Error('Firestore not initialized')

  const messagesRef = collection(db, 'conversations', conversationId, 'messages')
  const docRef = await addDoc(messagesRef, {
    ...message,
    createdAt: serverTimestamp(),
  })

  // 대화 업데이트 시간 갱신
  await updateDoc(doc(db, 'conversations', conversationId), {
    updatedAt: serverTimestamp(),
  })

  return docRef.id
}

// 대화 메시지 조회
export async function getMessages(conversationId: string): Promise<ConversationMessage[]> {
  if (!db) throw new Error('Firestore not initialized')

  const messagesRef = collection(db, 'conversations', conversationId, 'messages')
  const q = query(messagesRef, orderBy('createdAt', 'asc'))

  const querySnapshot = await getDocs(q)
  return querySnapshot.docs.map(doc => doc.data()) as ConversationMessage[]
}

// 분석 데이터 업데이트 (기능 추천 수락률 등)
export async function updateAnalytics(
  featureId: string,
  accepted: boolean
): Promise<void> {
  if (!db) throw new Error('Firestore not initialized')

  const analyticsRef = doc(db, 'analytics', 'recommendations')
  const docSnap = await getDoc(analyticsRef)

  if (docSnap.exists()) {
    const data = docSnap.data()
    const featureStats = data[featureId] || { suggested: 0, accepted: 0 }

    await updateDoc(analyticsRef, {
      [featureId]: {
        suggested: featureStats.suggested + 1,
        accepted: featureStats.accepted + (accepted ? 1 : 0),
      },
      updatedAt: serverTimestamp(),
    })
  }
}
