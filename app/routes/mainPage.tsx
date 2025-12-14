import React from "react";
import { useNavigate } from "react-router-dom";
import NavBar from "app/components/_navBar";
import { useID } from "~/context/IDContext";

export default function Main() {
  const navigate = useNavigate();
  const { id, clearId } = useID();
  console.log(id)
  const handleNavigation = (path: string) => {
    navigate(path);
  };

  const handleLogout = () => {
    // Confirm logout action
    const confirmed = window.confirm("Are you sure you want to logout?");
    if (confirmed) {
       clearId();
      alert("You have been logged out.");
      navigate("/login"); // Redirect to login page
    }
  };

  return (
    <>
      <NavBar />
      <div className="flex flex-col items-center min-h-screen bg-gray-100 p-8">
        <h1 className="text-3xl font-bold text-lime-600 mb-8">Main Menu</h1>
        <div className="flex flex-col space-y-4 w-full max-w-md">
          <button
            className="bg-blue-500 text-black py-2 px-4 rounded-lg hover:bg-blue-600 w-full"
            onClick={() => handleNavigation("/customerList")}
          >
            รายชื่อลูกค้า
          </button>
          <button
            className="bg-gray-500 text-black py-2 px-4 rounded-lg hover:bg-gray-600 w-full"
            onClick={() => handleNavigation("/engineerList")}
          >
            รายชื่อช่าง
          </button>
          <button
            className="bg-gray-500 text-black py-2 px-4 rounded-lg hover:bg-gray-600 w-full"
            onClick={() => handleNavigation("/sparePartsList")}
          >
            รายการอะไหล่
          </button>
          <button
            className="bg-gray-500 text-black py-2 px-4 rounded-lg hover:bg-gray-600 w-full"
            onClick={() => handleNavigation("/historyRequestAdmin")}
          >
            รายการเบิกของ
          </button>
          <button
            className="bg-lime-500 text-black py-2 px-4 rounded-lg hover:bg-lime-600 w-full"
            onClick={() => handleNavigation("/adWorkList")}
          >
            งานที่รอการทำ
          </button>
          <button
            className="bg-purple-500 text-black py-2 px-4 rounded-lg hover:bg-purple-600 w-full"
            onClick={() => handleNavigation("/workWaitList")}
          >
            งานที่ช่างกำลังทำ
          </button>
          <button
            className="bg-black text-white py-2 px-4 rounded-lg hover:bg-gray-800 w-full"
            onClick={() => handleNavigation("/allWorkEnd")}
          >
            งานที่จบแล้ว
          </button>
          <button
            className="bg-orange-500 text-black py-2 px-4 rounded-lg hover:bg-orange-600 w-full"
            onClick={() => handleNavigation("/profile")}
          >
            โปรไฟล์ผู้ใช้
          </button>
          <button
            className="bg-red-500 text-white py-2 px-4 rounded-lg hover:bg-red-600 w-full"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      </div>
    </>
  );
}
