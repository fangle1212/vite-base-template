<script setup lang="ts" name="watch-demo">
import { ref, watch, reactive } from "vue";
const sum = ref<number>(0);
const teacher = ref<{ age: number; name: string; car: { name: string } }>({
  age: 18,
  name: "Mr. Smith",
  car: { name: "宝马" },
});
const student = reactive<{ age: number; name: string; car: { name: string } }>({
  age: 20,
  name: "Alice",
  car: { name: "奥迪" },
});

function changeTeacherAge() {
  teacher.value.age += 1;
}

function changeTeacherName() {
  teacher.value.name = "Ms. Johnson" + Math.random();
}

function changeTeacher() {
  teacher.value = {
    age: Math.random(),
    name: "Ms. Johnson" + Math.random(),
    car: { name: "奔驰" },
  };
}
function changeTeacherCarName() {
  teacher.value.car.name = "特斯拉";
}
function changeTeacherCar() {
  teacher.value.car = { name: "路虎" };
}

function changeStudentAge() {
  student.age += 1;
}

function changeStudentName() {
  student.name = "Ms. Johnson" + Math.random();
}

function changeStudent() {
  Object.assign(student, {
    age: Math.random(),
    name: "Ms. Johnson" + Math.random(),
    car: { name: "奔驰" },
  });
}

function changeStudentCarName() {
  student.car.name = "路虎";
}

function changeStudentCar() {
  student.car = { name: "路虎" };
}

// 第一种情况 监听ref基础类型
watch(sum, (newVal, oldVal) => {
  console.log("ref sum changed:", oldVal, "->", newVal);
});

/**
 * 第二种情况 监听ref复杂类型
 * 1、只监听整个数据的变化
 * 2、不会监听对象内部属性的变化（需要开启深度监听）
 */
watch(
  teacher,
  (newVal, oldVal) => {
    console.log("ref teacher changed:", oldVal, "->", newVal);
  },
  {
    deep: true,
  },
);

watch(
  () => teacher.value.age,
  (newVal, oldVal) => {
    console.log("ref teacher.age changed:", oldVal, "->", newVal);
  },
);

watch(teacher.value.car, (newVal, oldVal) => {
  console.log("ref teacher.car changed:", oldVal, "->", newVal);
});

/**
 * 第三种情况 监听reactive复杂类型
 * 自动开启深度监听
 */
watch(student, (newVal, oldVal) => {
  console.log("reactive student changed:", oldVal, "->", newVal);
});

watch(
  () => student.age,
  (newVal, oldVal) => {
    console.log("reactive student.age changed:", oldVal, "->", newVal);
  },
);

watch(student.car, (newVal, oldVal) => {
  console.log("reactive student.car changed:", oldVal, "->", newVal);
});
</script>

<template>
  {{ sum }}
  <button @click="sum++">sum+1</button>
  <br /><br />
  {{ teacher.name }} - {{ teacher.age }} - {{ teacher.car.name }}
  <button @click="changeTeacherAge">teacher age +1</button>
  <button @click="changeTeacherName">change teacher name</button>
  <button @click="changeTeacher">change teacher</button>
  <button @click="changeTeacherCarName">change teacher car name</button>
  <button @click="changeTeacherCar">change teacher car</button>
  <br /><br />
  {{ student.name }} - {{ student.age }} - {{ student.car.name }}
  <button @click="changeStudentAge">student age +1</button>
  <button @click="changeStudentName">change student name</button>
  <button @click="changeStudent">change student</button>
  <button @click="changeStudentCarName">change student car name</button>
  <button @click="changeStudentCar">change student car</button>
</template>

<style scoped></style>
