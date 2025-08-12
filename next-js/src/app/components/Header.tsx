export default function Header() {
  return (
    <header className="text-center mb-12 max-w-xl p-10">
      <h1 className="text-6xl font-extrabold">
        Get in{" "}
        <span
          style={{
            background: "linear-gradient(90deg, #ffffff, #5439ac)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            display: "inline-block",
          }}
        >
          touch
        </span>
      </h1>
      <p className="mt-3 text-gray-300 text-lg">
I create modern, eye-catching UI designs with smooth animations.

      </p>
    </header>
  );
}
