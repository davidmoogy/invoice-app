import Sidebar from "../components/Sidebar/Sidebar"
import Headerinvoice from "../components/InvoicesHeader/Headerinvoice"

export default function MainScreen(){
    return (
       <div className="screen">
            <Sidebar/>
            <Headerinvoice/>
       </div>
    )
}