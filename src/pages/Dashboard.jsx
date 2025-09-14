

// import Sidebar from '../components/layout/Sidebar';
import Sidebar from '../compoents/layout/SideBar';
import Topbar from '../compoents/layout/Topbar';
import ContractsTable from '../compoents/dashboard/ContractsTable';
import UploadFiles from '../UploadFiles/UploadFiles';

export default function Dashboard() {
  return (
    <div className="flex"> 
      <Sidebar />
      <div className="flex-1">
        <Topbar />
        <div className="p-4 space-y-6">
          {/* Upload Section */}
          <h2 className="text-xl font-bold">Upload Contract Files</h2>
          <UploadFiles />

          {/* Contracts Table */}
          <ContractsTable />
        </div>
      </div>
    </div>
  );
}


