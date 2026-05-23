export default function Loading() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center bg-white">
      <div
        className="h-10 w-10 animate-spin rounded-full border-4 border-khoatom-blue border-t-transparent"
        role="status"
        aria-label="Đang tải"
      />
    </div>
  );
}
