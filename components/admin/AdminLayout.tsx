import AdminSidebar from './AdminSidebar'
import AdminNavbar from './AdminNavbar'
import { ChildrenInterface } from '@/types'

const AdminLayout = ({ children }: ChildrenInterface) => {
    return (
        <div className='flex'>
            <AdminSidebar />

            <div className='flex-1'>
                <AdminNavbar />

                <main className='p-6 h-full'>
                    {children}
                </main>
            </div>
        </div>
    )
}

export default AdminLayout