export interface Photo {
  id?: number
  base64Image?: string
  file?: File
  loading?: boolean
  error?: string
  photoType?: string
}
