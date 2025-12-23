import AdminForm from '@/components/admin/AdminForm';

export default function AdminPage() {
    return (
        <div className="flex flex-col min-h-screen pt-16 bg-gray-50">
            <div className="container mx-auto px-4">
                <h1 className="text-3xl font-bold text-center my-8">K-Jjajang Map Admin</h1>
                <AdminForm />
            </div>
        </div>
    );
}
