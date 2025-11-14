import print from 'vue3-print-nb';

export function onMounted({app, router}: any) {
  app.use(print)
}
