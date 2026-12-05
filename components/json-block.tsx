export function JsonBlock({ value }: { value: unknown }) {
  return (
    <pre className="max-h-72 overflow-auto bg-[#1c1915] p-4 font-mono text-[12px] leading-relaxed text-[#f3eadf]">
      {JSON.stringify(value, null, 2)}
    </pre>
  );
}
