export interface ContactFormData {
  name: string
  email: string
  message: string
}

export interface ContactInfo {
  type: "email" | "phone" | "address" | "hours"
  label: string
  value: string
  link?: string
}
