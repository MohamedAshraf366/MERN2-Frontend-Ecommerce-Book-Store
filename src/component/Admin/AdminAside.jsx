import React, { useState } from "react";
import { Link } from "react-router-dom";

function AdminAside() {
  const [open, setOpen] = useState(false);

  const linksAside = [
    {id:1, link:'/admin/allBook', name:'See All Books'},
    {id:2, link:'/admin/createBook', name:'Add Book'},
    {id:3, link:'/', name:'Return to home page'},
  ];

  return (
    <>
      
      <button
        onClick={() => setOpen(true)}
        className="cursor-pointer inline-flex items-center p-2 mt-2 ms-3 text-sm text-gray-500 rounded-lg sm:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200"
      >
        <span className="sr-only">Toggle sidebar</span>
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
          <path d="M2 4.75A.75.75 0 012.75 4h14.5a.75.75 0 010 1.5H2.75A.75.75 0 012 4.75zm0 10.5a.75.75 0 01.75-.75h7.5a.75.75 0 010 1.5h-7.5a.75.75 0 01-.75-.75zM2 10a.75.75 0 01.75-.75h14.5a.75.75 0 010 1.5H2.75A.75.75 0 012 10z"/>
        </svg>
      </button>

      {/* overlay */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-gray-500/50 bg-opacity-30 z-30 sm:hidden"
        ></div>
      )}

      {/* sidebar */}
      <aside
        className={`bg-gray-50 fixed top-0 left-0 z-40 w-64 h-screen transition-transform 
          ${ open ? "translate-x-0" : "-translate-x-full"
        } sm:translate-x-0`}
      >
        <div className="h-full px-3 py-4 overflow-y-auto  mt-32">
          <ul className="space-y-2 font-medium">
            {linksAside.map((m) => (
              <li key={m.id}>
                <Link
                  to={m.link}
                  className="flex items-center p-2 text-gray-900 rounded-lg dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 group"
                  onClick={() => setOpen(false)} // يقفل لما تختار رابط
                >
                  <span className="flex-1 ms-3 whitespace-nowrap">{m.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </>
  );
}

export default AdminAside;
