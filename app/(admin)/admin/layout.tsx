import AdminLayout from "@/components/admin/AdminLayout"
import { ChildrenInterface } from "@/types"


const Layout = ({ children }: ChildrenInterface) => {
    return (
        <div>
            <AdminLayout>
                {children}
            </AdminLayout>
        </div>
    )
}

export default Layout