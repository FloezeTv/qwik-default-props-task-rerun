import { component$, useSignal, useTask$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";

const getValue = (): number => 0;

const ComponentA = component$(({ value = 0 }: { value?: number }) => {
  useTask$(({ track }) =>
    console.log(
      "Component A task value:",
      track(() => value),
    ),
  );
  console.log("Component A value:", value);
  return <div>Component A value: {value}</div>;
});

const ComponentB = component$(({ value = getValue() }: { value?: number }) => {
  useTask$(({ track }) =>
    console.log(
      "Component B task value:",
      track(() => value),
    ),
  );
  console.log("Component B value:", value);
  return <div>Component B value: {value}</div>;
});

export default component$(() => {
  const num = useSignal(0);
  return (
    <>
      <button onClick$={() => num.value++}>Click me</button>
      <ComponentA value={num.value} />
      <ComponentB value={num.value} />
    </>
  );
});

export const head: DocumentHead = {
  title: "Welcome to Qwik",
  meta: [
    {
      name: "description",
      content: "Qwik site description",
    },
  ],
};
