export default function CheckoutLayout({ children }: { children: React.ReactNode }) {
    return (
        <div style={{ backgroundColor: "var(--bg-primary)", minHeight: "100vh" }}>
            {children}
        </div>
    );
}
