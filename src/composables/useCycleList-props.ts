import { computed, ref, toRef, type Ref, type MaybeRefOrGetter } from 'vue'

export interface useCycleListConfig {
  fallbackIndex?: number
  fallbackValue?: any
}

export const useCycleListConfigDefaults: useCycleListConfig = {
  fallbackIndex: 0,
  fallbackValue: undefined,
}

export const useCycleList = <T>(list: MaybeRefOrGetter<T[]>, config?: useCycleListConfig) => {
  const _config = { ...useCycleListConfigDefaults, ...config }
  const activeIndex = ref(0)
  const listRef = toRef(list) as Ref<T[]>

  const state = computed({
    get() {
      return listRef.value[activeIndex.value]
    },
    set(value) {
      const index = value === undefined ? -1 : listRef.value.indexOf(value)
      if (index === -1) {
        throw new Error(`${value} is not found in the list and cannot be set as the active state.`)
      }
      activeIndex.value = index
    },
  })

  const next = () => {
    if (activeIndex.value < listRef.value.length - 1) {
      activeIndex.value++
    } else {
      activeIndex.value = 0
    }
  }

  const prev = () => {
    if (activeIndex.value > 0) {
      activeIndex.value--
    } else {
      activeIndex.value = listRef.value.length - 1
    }
  }

  const go = (index: number) => {
    if (index < 0 || index >= listRef.value.length) {
      if (_config.fallbackIndex !== undefined) {
        activeIndex.value = _config.fallbackIndex
      } else {
        throw new Error(`Index ${index} is out of bounds and no fallback index is provided.`)
      }
    } else {
      activeIndex.value = index
    }
  }

  return { state, next, prev, go }
}
