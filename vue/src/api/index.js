// ==================== API 层（已切换为 mock 数据，无需后端） ====================
import {
  mockUserApi,
  mockProductApi,
  mockCategoryApi,
  mockCartApi,
  mockOrderApi,
  mockAddressApi,
  mockReviewApi,
  mockMessageApi,
  mockCustomApi,
  mockTopicApi,
  mockDeliveryApi
} from '@/mock/index'
import { mockAiApi } from '@/mock/ai'

export const userApi = mockUserApi
export const productApi = mockProductApi
export const categoryApi = mockCategoryApi
export const cartApi = mockCartApi
export const orderApi = mockOrderApi
export const addressApi = mockAddressApi
export const reviewApi = mockReviewApi
export const messageApi = mockMessageApi
export const customApi = mockCustomApi
export const topicApi = mockTopicApi
export const deliveryApi = mockDeliveryApi
export const aiApi = mockAiApi
