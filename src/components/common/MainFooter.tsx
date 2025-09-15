export const MainFooter = () => {
  return (
    <div className="bg-[#242425] w-full h-10 flex items-center justify-center z-10">
      <p className="text-sm text-muted-foreground">
        © {new Date().getFullYear()} CookingApp. Todos los derechos reservados.
      </p>
    </div>
  );
};
