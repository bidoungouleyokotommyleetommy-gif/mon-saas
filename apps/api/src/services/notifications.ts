export const notifications = {
  email: async (to: string, subject: string) => ({ channel: "email", to, subject, queued: true }),
  whatsapp: async (phone: string, template: string) => ({
    channel: "whatsapp",
    phone,
    template,
    queued: true,
    integration: "planned"
  })
};
