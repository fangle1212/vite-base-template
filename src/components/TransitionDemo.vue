<script setup lang="ts" name="transition-demo">
type Person = {
  name: string;
  height: number;
};

type Student = Person & {
  age: number;
};

interface Teacher extends Person {
  subject: string;
}

interface Teacher {
  age: number;
}

const stu: Student = { name: "aaa", age: 20, height: 150 };
const tea: Omit<Teacher, "age"> = { name: "nnn", subject: "math", height: 150 };
const name: Pick<Person, "name"> = { name: "q2r3r4" };

console.log(stu, tea, name);

import { ref } from "vue";
const show = ref(false);
</script>

<template>
  <button @click="show = !show">Toggle</button>
  <Transition name="fade">
    <p v-if="show">hello</p>
  </Transition>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.5s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
