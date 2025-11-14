import { createApp } from 'vue';
import vue3PrintNb from 'vue3-print-nb';

export function onAppCreated({ app }: any) {
  app.use(vue3PrintNb);
}
