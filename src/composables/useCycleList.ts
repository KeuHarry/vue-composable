import { computed, ref, toRef, type Ref, type MaybeRefOrGetter } from 'vue'

export const useCycleList = (list: MaybeRefOrGetter<any[]>) => {
  const activeIndex = ref(0)
  const listRef = toRef(list)

  const state = computed(() => {
    return listRef.value[activeIndex.value]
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
    if (index < 0 || index >= listRef.value.length) return
    activeIndex.value = index
  }

  return { state, next, prev, go }
}
