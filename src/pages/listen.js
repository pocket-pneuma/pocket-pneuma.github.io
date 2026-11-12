import Head from "next/head";
import { useState, useEffect } from "react";
import { Module1Icon,  Module2Icon,  Module3Icon, Module4Icon, Module5Icon, ChevronIcon } from "@/components/icons";

function ModuleContainer({visible, moduleInfo, moduleId, sessionId, setSessionId}) {
  const [rendered, setRendered] = useState(false);
  const [opaque, setOpaque] = useState(false);

  useEffect(() => {
    if (visible) {
      setRendered(true);

      setTimeout(() => {
        setOpaque(true);
      }, 20);

    } else {
      setOpaque(false);
    }
  }, [visible]);

  const handleTransitionEnd = () => {
    if (!visible) {
      setRendered(false);
    }
  };

  return (
    <div className={`module-container bg-${moduleInfo.color}-3 ${rendered ? "block" : "hidden"} ${opaque ? "opacity-100 left-0 z-10 ease-in" : "opacity-0 -left-3 z-1 ease-out"}
                    absolute top-0
                    rounded-lg w-full h-full duration-400`}
        onTransitionEnd={handleTransitionEnd}>
      <div className="h-full relative grid grid-rows-[min-content_auto]">
        <div className={`bg-${moduleInfo.color}-3 rounded-t-lg w-full h-20 duration-200`}>
          <div className={`bg-${moduleInfo.color}-2 rounded-lg w-full h-full px-5 flex items-center duration-200`}>
            <h2>{moduleInfo.name}</h2>
          </div>
        </div>

        <div className="relative h-full overflow-y-auto">
          <div className={`sessions-container module-${moduleId}-sessions`}>
            { moduleInfo.sessions.map((session, idx) => {
              return <div key={idx} className="session w-full p-5 pt-3 border-b-3 last:border-b-0 border-white/25">
                <h3>{session.name}</h3>
                <button type="button" className={`bg-${moduleInfo.color}-2 hover:bg-${moduleInfo.color}-25
                                    ${sessionId[0] == idx && sessionId[1] == 0 && "bg-white hover:bg-white text-teal-5"}
                                    block w-full text-left cursor-pointer rounded-t-md py-3 px-4 mb-1`}
                     onClick={() => setSessionId([idx, 0])}
                  >Morning</button>
                <button type="button" className={`bg-${moduleInfo.color}-2 hover:bg-${moduleInfo.color}-25
                                    ${sessionId[0] == idx && sessionId[1] == 1 && "bg-white hover:bg-white text-teal-5"}
                                    block w-full text-left cursor-pointer rounded-b-md py-3 px-4`}
                     onClick={() => setSessionId([idx, 1])}
                  >Evening</button>
              </div>
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Listen() {
  const [moduleId, setModuleId] = useState(0);
  const [sessionId, setSessionId] = useState([0, 0]);
  const [listView, setListView] = useState(true);

  const moduleInfo = [
    {
      name: "Module 1",
      color: "gold",
      sessions: [
        { name: "Session 1", time: 0, morning: "", evening: "" },
        { name: "Session 2", time: 1, morning: "", evening: "" },
        { name: "Session 3", time: 0, morning: "", evening: "" },
        { name: "Session 4", time: 1, morning: "", evening: "" },
      ]
    },
    {
      name: "Module 2",
      color: "green",
      sessions: [
        { name: "Session 1", time: 0, morning: "", evening: "" },
        { name: "Session 2", time: 1, morning: "", evening: "" },
        { name: "Session 3", time: 0, morning: "", evening: "" },
        { name: "Session 4", time: 1, morning: "", evening: "" },
      ]
    },
    {
      name: "Module 3",
      color: "silver",
      sessions: [
        { name: "Session 1", time: 0, morning: "", evening: "" },
        { name: "Session 2", time: 1, morning: "", evening: "" },
        { name: "Session 3", time: 0, morning: "", evening: "" },
        { name: "Session 4", time: 1, morning: "", evening: "" },
      ]
    },
    {
      name: "Module 4",
      color: "blue",
      sessions: [
        { name: "Session 1", time: 0, morning: "", evening: "" },
        { name: "Session 2", time: 1, morning: "", evening: "" },
        { name: "Session 3", time: 0, morning: "", evening: "" },
        { name: "Session 4", time: 1, morning: "", evening: "" },
      ]
    },
    {
      name: "Module 5",
      color: "pink",
      sessions: [
        { name: "Session 1", time: 0, morning: "", evening: "" },
        { name: "Session 2", time: 1, morning: "", evening: "" },
        { name: "Session 3", time: 0, morning: "", evening: "" },
        { name: "Session 4", time: 1, morning: "", evening: "" },
      ]
    }
  ];

  const changeModule = (id) => {
    setModuleId(id);
    setSessionId([0, 0]);
  }

  // let loadClasses = "text-teal-5";
  // moduleInfo.forEach((module) => {
  //   loadClasses += `bg-${module.color}-0 bg-${module.color}-1 bg-${module.color}-2 bg-${module.color}-25 bg-${module.color}-3 `;
  //   loadClasses += `hover:bg-${module.color}-0 hover:bg-${module.color}-1 hover:bg-${module.color}-2 hover:bg-${module.color}-25 hover:bg-${module.color}-3 `;
  // })

  const minimizeListView = () => {

  }

  return (
    <>
    <Head>
      <title>Listen to Pocket Pneuma</title>
    </Head>
    <span className={"text-teal-5 bg-gold-0 bg-gold-1 bg-gold-2 bg-gold-25 bg-gold-3 hover:bg-gold-0 hover:bg-gold-1 hover:bg-gold-2 hover:bg-gold-25 hover:bg-gold-3 bg-green-0 bg-green-1 bg-green-2 bg-green-25 bg-green-3 hover:bg-green-0 hover:bg-green-1 hover:bg-green-2 hover:bg-green-25 hover:bg-green-3 bg-silver-0 bg-silver-1 bg-silver-2 bg-silver-25 bg-silver-3 hover:bg-silver-0 hover:bg-silver-1 hover:bg-silver-2 hover:bg-silver-25 hover:bg-silver-3 bg-blue-0 bg-blue-1 bg-blue-2 bg-blue-25 bg-blue-3 hover:bg-blue-0 hover:bg-blue-1 hover:bg-blue-2 hover:bg-blue-25 hover:bg-blue-3 bg-pink-0 bg-pink-1 bg-pink-2 bg-pink-25 bg-pink-3 hover:bg-pink-0 hover:bg-pink-1 hover:bg-pink-2 hover:bg-pink-25 hover:bg-pink-3"}>
      </span>
    
    <div className="grid grid-cols-2 fixed top-0 w-full p-5 pt-25 h-full">
      <button className="fixed block p-5 rounded-lg bg-slate-800">
        uwu
      </button>

      <div className="p-8 pt-5 bg-slate-900 rounded-lg grid grid-rows-[min-content_auto]">
        <div className="flex items-center">
          <h1 className="mr-auto">Listen</h1>
          <button type="button" className="block rounded-full cursor-pointer duration-200 hover:bg-white/25 active:bg-white/50"
            onClick={minimizeListView}>
            <ChevronIcon size={44} className="pr-1" />
          </button>
        </div>
        
        <div className="relative">

          <div className="grid grid-cols-[min-content_auto] gap-5 h-full">

            <div className="bg-teal-3 rounded-lg">
              <button type="button" className={`block p-2 m-2 rounded-lg bg-transparent ${moduleId == 0 && "bg-white/20"} hover:bg-white/25 active:bg-white/50 duration-200 cursor-pointer`} onClick={() => changeModule(0)}>
                <Module1Icon size={54}/>
              </button>
              <button type="button" className={`block p-2 m-2 rounded-lg bg-transparent ${moduleId == 1 && "bg-white/20"} hover:bg-white/25 active:bg-white/50 duration-200 cursor-pointer`} onClick={() => changeModule(1)}>
                <Module2Icon size={54}/>
              </button>
              <button type="button" className={`block p-2 m-2 rounded-lg bg-transparent ${moduleId == 2 && "bg-white/20"} hover:bg-white/25 active:bg-white/50 duration-200 cursor-pointer`} onClick={() => changeModule(2)}>
                <Module3Icon size={54}/>
              </button>
              <button type="button" className={`block p-2 m-2 rounded-lg bg-transparent ${moduleId == 3 && "bg-white/20"} hover:bg-white/25 active:bg-white/50 duration-200 cursor-pointer`} onClick={() => changeModule(3)}>
                <Module4Icon size={54}/>
              </button>
              <button type="button" className={`block p-2 m-2 rounded-lg bg-transparent ${moduleId == 4 && "bg-white/20"} hover:bg-white/25 active:bg-white/50 duration-200 cursor-pointer`} onClick={() => changeModule(4)}>
                <Module5Icon size={54}/>
              </button>
            </div>

            <div className="relative">
              <ModuleContainer visible={moduleId == 0} moduleInfo={moduleInfo[0]} moduleId={0} sessionId={sessionId} setSessionId={setSessionId} />
              <ModuleContainer visible={moduleId == 1} moduleInfo={moduleInfo[1]} moduleId={1} sessionId={sessionId} setSessionId={setSessionId} />
              <ModuleContainer visible={moduleId == 2} moduleInfo={moduleInfo[2]} moduleId={2} sessionId={sessionId} setSessionId={setSessionId} />
              <ModuleContainer visible={moduleId == 3} moduleInfo={moduleInfo[3]} moduleId={3} sessionId={sessionId} setSessionId={setSessionId} />
              <ModuleContainer visible={moduleId == 4} moduleInfo={moduleInfo[4]} moduleId={4} sessionId={sessionId} setSessionId={setSessionId} />
            </div>

          </div>

        </div>
      </div>

      <div></div>

    </div>
    </>
  );
}
