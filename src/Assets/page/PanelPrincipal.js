import Cards from "../Components/Card/card";
export default function PanelPrincipal() {
  return (
    <><div>
          <h1 className="text-3xl font-bold underline mb-4">Panel de control</h1>
          <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Cards />
              <Cards />
              <Cards />
              <Cards />
          </div>
          <div className="mt-6">
              <p className="text-gray-300">

              </p>
          </div>
      </div><div className="grid grid-cols-12 grid-rows-12 gap-4">
              <div className="col-span-3"><Cards></Cards></div>
              <div className="col-span-3 col-start-4"><Cards></Cards></div>
              <div className="col-span-3 col-start-7"><Cards></Cards></div>
              <div className="col-span-3 col-start-10"><Cards></Cards></div>
              <div className="col-span-9 row-span-3 row-start-2"><Cards></Cards></div>
              <div className="col-span-9 row-span-3 col-start-1 row-start-5"><Cards></Cards></div>
              <div className="col-span-3 row-span-6 col-start-10 row-start-2"><Cards></Cards></div>
          </div></>
    
  );
}