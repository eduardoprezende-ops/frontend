import RegisterForm from "../RegisterForm";

export default function RegisterFormExample() {
  return (
    <div className="max-w-md mx-auto p-8">
      <RegisterForm
        onSubmit={(data) => console.log("Register submitted:", data)}
        isLoading={false}
      />
    </div>
  );
}
