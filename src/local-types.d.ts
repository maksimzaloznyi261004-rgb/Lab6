declare module '*.vue' {
  const component: unknown
  export default component
}

declare module '*.css' {
  const styles: Record<string, string>
  export default styles
}

declare module 'vue' {
  export interface Ref<T> {
    value: T
  }

  export interface ComputedRef<T> {
    readonly value: T
  }

  export function ref<T>(value: T): Ref<T>
  export function computed<T>(getter: () => T): ComputedRef<T>
  export function reactive<T extends object>(value: T): T
  export function createApp(component: unknown): {
    use(plugin: unknown): ReturnType<typeof createApp>
    mount(selector: string): unknown
  }
}

declare module 'pinia' {
  type UnwrapStoreValue<T> = T extends import('vue').Ref<infer Value>
    ? Value
    : T extends import('vue').ComputedRef<infer Value>
      ? Value
      : T

  type UnwrapStore<Store> = {
    [Key in keyof Store]: UnwrapStoreValue<Store[Key]>
  }

  export function createPinia(): unknown
  export function defineStore<Id extends string, Store>(id: Id, setup: () => Store): () => UnwrapStore<Store>
}

declare module 'vue-router' {
  export interface RouteRecordRaw {
    path: string
    name?: string
    component: unknown
  }

  export function createRouter(options: { history: unknown; routes: RouteRecordRaw[] }): unknown
  export function createWebHistory(base?: string): unknown
  export const RouterLink: unknown
  export const RouterView: unknown
}
