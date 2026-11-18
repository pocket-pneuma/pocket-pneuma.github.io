import Head from "next/head";
import { useState, useEffect } from "react";
import { Collapse } from "@mui/material";
import AudioPlayer from 'react-h5-audio-player';
import 'react-h5-audio-player/lib/styles.css';
import { Module1Icon,  Module2Icon,  Module3Icon, Module4Icon, Module5Icon, ChevronIcon, PlayIcon,
         PlayOIcon, PauseOIcon, Skip10BackwardOIcon, Skip10ForwardOIcon, VolumeUpOIcon, VolumeXOIcon } from "@/components/icons";

function Complete({status = 0, className}) {
  return <div className={`${className} rounded-full size-4 border-3 border-gold-0
                          ${status == 1 && "status-1"} ${status == 2 && "bg-gold-0"}`}></div>;
}

function ModuleList({visible, moduleInfo, moduleId, currentId, setCurrentId}) {
  const [rendered, setRendered] = useState(false);
  const [opaque, setOpaque] = useState(false);
  const [allExpanded, setAllExpanded] = useState(true);
  const [expanded, setExpanded] = useState(new Array(moduleInfo.days.length).fill(true))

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

  const toggleExpandAll = () => {
    const newAllExpanded = !allExpanded;
    setAllExpanded(newAllExpanded);

    if (newAllExpanded) {
      setExpanded(new Array(expanded.length).fill(true));
    } else {
      const newArray = new Array(expanded.length).fill(false);
      if (moduleId == currentId.module) {
        newArray[currentId.day] = true;
      }
      setExpanded(newArray);
    }
  }

  /*
  EXPANDING RULES
  No expanding if your moduleID is currentModule and your dayIDX is currentDay
  */
  const toggleExpand = (idx) => {
      const newExpanded = expanded.with(idx, !expanded[idx]);
      setExpanded(newExpanded);

      let isAllExpanded = false;
      newExpanded.forEach((day, dayId) => {
        if ((moduleId == currentId.module) && (currentId.day == dayId)) { } else {
          isAllExpanded = isAllExpanded || day;
        }
      });
      console.log(isAllExpanded);
      setAllExpanded(isAllExpanded);
  }

  return (
    <div className={`module-container bg-${moduleInfo.color}-3 ${rendered ? "block" : "hidden"} ${opaque ? "opacity-100 left-0 z-10 ease-in" : "opacity-0 -left-3 z-1 ease-out"}
                    absolute top-0
                    rounded-lg w-full h-full duration-400`}
        onTransitionEnd={handleTransitionEnd}>
      <div className="h-full relative grid grid-rows-[min-content_auto]">

        <div className={`bg-${moduleInfo.color}-3 rounded-t-lg w-full h-20 duration-200`}>
          <div className={`bg-${moduleInfo.color}-2 rounded-lg w-full h-full px-5 flex items-center`}>

            <button className="flex items-center duration-200 cursor-pointer hover:opacity-70" 
                    aria-label={allExpanded ? "Collapse all in Module 1" : "Expand all in Module 1"}
                    onClick={toggleExpandAll}>
              <h2>{moduleInfo.name}</h2>
              <div className="flex flex-col mx-2 px-2">
                <ChevronIcon size={32} direction={allExpanded ? "down" : "up"} className="duration-200 -mb-2" />
                <ChevronIcon size={32} direction={allExpanded ? "up" : "down"} className="duration-200 -mt-1" />
              </div>
            </button>
            <Complete status={moduleInfo.status} className="ml-auto" />
          </div>
        </div>

        <div className="relative h-full overflow-y-auto scrollbar-thumb-white/40">
          <div className={`days-container module-${moduleId}-days`}>
            { moduleInfo.days.map((day, idx) => {
              const currentDay = currentId.module == moduleId && currentId.day == idx;
              const status = day.morningDone && day.eveningDone ? 2 : !day.morningDone && !day.eveningDone ? 0 : 1;
              
              return (<div key={idx} className={`day w-full p-5 pt-3 border-b-3 last:border-b-0 border-white/25 ${!expanded[idx] && "pb-3"}`}>

                <div className="flex items-center">
                  <button className={`flex items-center duration-200 ${!currentDay && "cursor-pointer hover:opacity-70"}`} 
                          aria-label={expanded[idx] ? `Collapse ${day.name} sessions` : `Expand ${day.name} sessions`}
                          disabled={currentDay}
                          onClick={() => { toggleExpand(idx) }}>
                    <h3>{day.name}</h3>
                    <ChevronIcon size={32} direction={expanded[idx] ? "up" : "down"} className={`mx-2 duration-200 ${currentDay && "hidden"}`} />
                  </button>
                  <Complete status={status} className="ml-auto" />
                </div>

                <div className={`h-0 overflow-hidden duration-200 ${expanded[idx] && "h-26"}`}>
                  <button type="button" 
                          className={`bg-${moduleInfo.color}-2 hover:bg-${moduleInfo.color}-25
                                      ${currentDay && currentId.time == 0 && "bg-white hover:bg-white text-teal-5"}
                                      mt-2 flex items-center w-full text-left cursor-pointer rounded-t-md py-3 px-4 duration-200 mb-1`}
                          disabled={!expanded[idx]}
                          onClick={() => setCurrentId({module: moduleId, day: idx, time: 0})}
                    >
                      <p>Morning</p>
                      { currentDay && (currentId.time == 0) ? 
                        <div className="ml-auto -mr-[2px]" aria-label="Playing...">
                          <PlayIcon size={25} color={moduleInfo.colorHex} />
                        </div>
                        :
                        <Complete status={day.morningDone ? 2 : 0} className="ml-auto" />
                      }
                    </button>
                  <button type="button" 
                          className={`bg-${moduleInfo.color}-2 hover:bg-${moduleInfo.color}-25
                                      ${currentDay && currentId.time == 1 && "bg-white hover:bg-white text-teal-5"}
                                      flex items-center w-full text-left cursor-pointer rounded-b-md py-3 px-4 duration-200`}
                          disabled={!expanded[idx]}
                          onClick={() => setCurrentId({module: moduleId, day: idx, time: 1})}
                    >
                      <p>Evening</p>
                      { currentDay && (currentId.time == 1) ? 
                        <div className="ml-auto -mr-[2px]" aria-label="Playing...">
                          <PlayIcon size={25} color={moduleInfo.colorHex} />
                        </div>
                        :
                        <Complete status={day.morningDone ? 2 : 0} className="ml-auto" />
                      }
                    </button>
                </div>
              </div>);

            })}
          </div>
        </div>
      </div>
    </div>
  )
}


function AudioController({audioInfo, setAudioInfo}) {
  useEffect(() => {
    const additionalControls = document.getElementsByClassName("rhap_additional-controls")[0].children;
    for (let control of additionalControls) {
      control.disabled = true;
    }
  })

  return (<div className="p-3 py-4 rounded-lg bg-teal-4 w-full">
      <AudioPlayer
        src={`/${audioInfo.audio}`}
        autoPlayAfterSrcChange={false}
        className="my-audio"
        customIcons={{ play: PlayOIcon, pause: PauseOIcon, 
                       forward: Skip10ForwardOIcon, rewind: Skip10BackwardOIcon,
                       volume: VolumeUpOIcon, volumeMute: VolumeXOIcon }}
        progressJumpSteps={{ backward: 10000, forward: 10000 }}
      />
    </div>)
}

export default function Listen() {
  const [moduleId, setModuleId] = useState(0);
  const [currentId, setCurrentId] = useState({module: 0, day: 0, time: 0});
  const [listView, setListView] = useState(true);
  const [audioInfo, setAudioInfo] = useState({module: null, day: null, time: null, audio: null});
  const [audioTime, setAudioTime] = useState(null);

  const moduleInfo = [
    {
      name: "Module 1",
      color: "gold",
      colorHex: "#FFC03A",
      status: 0,
      days: [
        { name: "Session 1", time: 0, morning: "city-quiet.mp3", morningDone: false, evening: "city-combat.mp3", eveningDone: false },
        { name: "Session 2", time: 1, morning: "", morningDone: false, evening: "", eveningDone: false },
        { name: "Session 3", time: 0, morning: "", morningDone: false, evening: "", eveningDone: false },
        { name: "Session 4", time: 1, morning: "", morningDone: false, evening: "", eveningDone: false },
      ]
    },
    {
      name: "Module 2",
      color: "green",
      colorHex: "#00E78A",
      status: 0,
      days: [
        { name: "Session 1", time: 0, morning: "", morningDone: false, evening: "", eveningDone: false },
        { name: "Session 2", time: 1, morning: "", morningDone: false, evening: "", eveningDone: false },
        { name: "Session 3", time: 0, morning: "", morningDone: false, evening: "", eveningDone: false },
        { name: "Session 4", time: 1, morning: "", morningDone: false, evening: "", eveningDone: false },
      ]
    },
    {
      name: "Module 3",
      color: "silver",
      colorHex: "#E6D3F3",
      status: 0,
      days: [
        { name: "Session 1", time: 0, morning: "", morningDone: false, evening: "", eveningDone: false },
        { name: "Session 2", time: 1, morning: "", morningDone: false, evening: "", eveningDone: false },
        { name: "Session 3", time: 0, morning: "", morningDone: false, evening: "", eveningDone: false },
        { name: "Session 4", time: 1, morning: "", morningDone: false, evening: "", eveningDone: false },
      ]
    },
    {
      name: "Module 4",
      color: "blue",
      colorHex: "#4683E5",
      status: 0,
      days: [
        { name: "Session 1", time: 0, morning: "", morningDone: false, evening: "", eveningDone: false },
        { name: "Session 2", time: 1, morning: "", morningDone: false, evening: "", eveningDone: false },
        { name: "Session 3", time: 0, morning: "", morningDone: false, evening: "", eveningDone: false },
        { name: "Session 4", time: 1, morning: "", morningDone: false, evening: "", eveningDone: false },
      ]
    },
    {
      name: "Module 5",
      color: "pink",
      colorHex: "#FF7988",
      status: 0,
      days: [
        { name: "Session 1", time: 0, morning: "", morningDone: false, evening: "", eveningDone: false },
        { name: "Session 2", time: 1, morning: "", morningDone: false, evening: "", eveningDone: false },
        { name: "Session 3", time: 0, morning: "", morningDone: false, evening: "", eveningDone: false },
        { name: "Session 4", time: 1, morning: "", morningDone: false, evening: "", eveningDone: false },
      ]
    }
  ];

  useEffect(() => {
    const currentDay = moduleInfo[currentId.module].days[currentId.day];
    setAudioInfo({
      module: moduleInfo[currentId.module].name,
      day: currentDay.name,
      time: currentId.time,
      audio: currentId.time == 0 ? currentDay.morning : currentDay.evening
    })
  }, [currentId])

  const changeModule = (id) => {
    setModuleId(id);
  }

  // let loadClasses = "text-teal-5";
  // moduleInfo.forEach((module) => {
  //   loadClasses += `bg-${module.color}-0 bg-${module.color}-1 bg-${module.color}-2 bg-${module.color}-25 bg-${module.color}-3 `;
  //   loadClasses += `hover:bg-${module.color}-0 hover:bg-${module.color}-1 hover:bg-${module.color}-2 hover:bg-${module.color}-25 hover:bg-${module.color}-3 `;
  // })

  const toggleListView = () => {
    setListView(!listView);
  }

  const iconClass = "icon-button block p-2 m-2 rounded-lg bg-teal-3 hover:bg-teal-4 active:bg-teal-5 duration-200 cursor-pointer";

  return (
    <>
    <Head>
      <title>Listen to Pocket Pneuma</title>
    </Head>
    <span className={"text-teal-5 text-gold-1 text-green-1 text-silver-1 text-blue-1 text-pink-1 bg-gold-0 bg-gold-1 bg-gold-2 bg-gold-25 bg-gold-3 hover:bg-gold-0 hover:bg-gold-1 hover:bg-gold-2 hover:bg-gold-25 hover:bg-gold-3 bg-green-0 bg-green-1 bg-green-2 bg-green-25 bg-green-3 hover:bg-green-0 hover:bg-green-1 hover:bg-green-2 hover:bg-green-25 hover:bg-green-3 bg-silver-0 bg-silver-1 bg-silver-2 bg-silver-25 bg-silver-3 hover:bg-silver-0 hover:bg-silver-1 hover:bg-silver-2 hover:bg-silver-25 hover:bg-silver-3 bg-blue-0 bg-blue-1 bg-blue-2 bg-blue-25 bg-blue-3 hover:bg-blue-0 hover:bg-blue-1 hover:bg-blue-2 hover:bg-blue-25 hover:bg-blue-3 bg-pink-0 bg-pink-1 bg-pink-2 bg-pink-25 bg-pink-3 hover:bg-pink-0 hover:bg-pink-1 hover:bg-pink-2 hover:bg-pink-25 hover:bg-pink-3"}>
      </span>

    
    <div className={`morning-time size-full fixed top-0`}>

      <div className="size-full fixed top-0">
        <div className={`evening-time z-0 size-full fixed top-0 duration-600 opacity-0 ${currentId.time == 1 && "opacity-100"} `}></div>
        
        <div className={`size-full fixed duration-600 ${currentId.time == 0 ? "top-0" : "top-100"}`}>
          <img className="absolute bottom-10 -right-45 xl:-right-25 duration-600" src="/assets/bg/sun.svg" alt="" />
        </div>
        
        <div className="w-full fixed bottom-0 lg:-bottom-10 right-0 duration-600">
          <svg width="1728" height="282" viewBox="0 0 1728 282" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M6.6145e-05 103.291C197.5 103.291 1039.5 0 1728 0C1728 106.57 1728 282 1728 282H6.6145e-05C6.6145e-05 282 -8.26812e-05 211.5 6.6145e-05 103.291Z" fill="#042F38"/>
          </svg>
        </div>
      </div>

      <div className="lg:grid lg:grid-cols-[min-content_auto] w-full p-5 pt-27 h-full">

        <button type="button" 
                className={`fixed block p-5 rounded-lg cursor-pointer duration-600 ease-in-out size-17 z-15
                            ${listView && "p-8 h-90 w-30 delay-0"} 
                            ${(!listView && (currentId.time == 1)) ? "bg-teal-4 hover:bg-teal-3 active:bg-teal-4" : "bg-teal-5 hover:bg-teal-4 active:bg-teal-5" }`}
                aria-label="Open modules"
                disabled={listView}
                onClick={toggleListView}>
          uwu
        </button>

        <Collapse id="module-container-container-container" in={listView} orientation="horizontal" 
                  className={`module-container-container-container absolute lg:relative lg:h-full z-20 ${listView && "mr-5"}`}
                  easing={{ enter: 'ease-in-out', exit: 'ease-out' }} timemout={600}>
          <div className={`module-view rounded-lg relative h-full overflow-hidden`}>
            
            <div className={`size-full bg-teal-4 duration-300 z-0 absolute ${(!listView && (currentId.time == 1)) ? "opacity-100" : "opacity-0"}`}></div>

            <div className="p-7 pt-5 grid grid-rows-[min-content_auto] max-w-full h-full relative z-1">
              <div className="flex items-center">
                <h1 className="mr-auto">Listen</h1>
                <button type="button" className="block rounded-full cursor-pointer duration-200 hover:bg-white/25 active:bg-white/50"
                        aria-label="Close modules"
                        onClick={toggleListView}>
                  <ChevronIcon size={44} className="pr-1" />
                </button>
              </div>
              
              <div className="relative">

                <div className="grid grid-cols-[min-content_auto] gap-5 h-full">

                  <div className="bg-teal-3 rounded-lg flex flex-col w-20">
                    <button type="button" className={`${iconClass} ${moduleId == 0 && "bg-teal-4"}`}
                            aria-label="Module 1"
                            onClick={() => changeModule(0)}>
                      <Module1Icon size={54} color={moduleId == 0 ? "#FFC03A" : "#FFFFFF"}/>
                    </button>
                    <button type="button" className={`${iconClass} ${moduleId == 1 && "bg-teal-4"}`}
                            aria-label="Module 2"
                            onClick={() => changeModule(1)}>
                      <Module2Icon size={54} color={moduleId == 1 ? "#00E78A" : "#FFFFFF"}/>
                    </button>
                    <button type="button" className={`${iconClass} ${moduleId == 2 && "bg-teal-4"}`}
                            aria-label="Module 3"
                            onClick={() => changeModule(2)}>
                      <Module3Icon size={54} color={moduleId == 2 ? "#E6D3F3" : "#FFFFFF"}/>
                    </button>
                    <button type="button" className={`${iconClass} ${moduleId == 3 && "bg-teal-4"}`}
                            aria-label="Module 4"
                            onClick={() => changeModule(3)}>
                      <Module4Icon size={54} color={moduleId == 3 ? "#4683E5" : "#FFFFFF"}/>
                    </button>
                    <button type="button" className={`${iconClass} ${moduleId == 4 && "bg-teal-4"}`}
                            aria-label="Module 5"
                            onClick={() => changeModule(4)}>
                      <Module5Icon size={54} color={moduleId == 4 ? "#FF7988" : "#FFFFFF"}/>
                    </button>
                  </div>

                  <div id="module-container-container" className="relative lg:w-[32vw]">
                    <ModuleList visible={moduleId == 0} moduleInfo={moduleInfo[0]} moduleId={0} currentId={currentId} setCurrentId={setCurrentId} />
                    <ModuleList visible={moduleId == 1} moduleInfo={moduleInfo[1]} moduleId={1} currentId={currentId} setCurrentId={setCurrentId} />
                    <ModuleList visible={moduleId == 2} moduleInfo={moduleInfo[2]} moduleId={2} currentId={currentId} setCurrentId={setCurrentId} />
                    <ModuleList visible={moduleId == 3} moduleInfo={moduleInfo[3]} moduleId={3} currentId={currentId} setCurrentId={setCurrentId} />
                    <ModuleList visible={moduleId == 4} moduleInfo={moduleInfo[4]} moduleId={4} currentId={currentId} setCurrentId={setCurrentId} />
                  </div>

                </div>

              </div>
            </div>
          </div>
        </Collapse>

        <div className="relative h-full z-10">
          <div className={`stars-bg size-full absolute duration-800 ease-in-out grid grid-cols-[auto_550px_auto]
                         ${currentId.time == 1 ? "rotate-0 -top-8 left-0 opacity-100" : "-rotate-5 -top-25 left-25 opacity-0"}`}>

            <img className={`absolute top-20 right-20 duration-800 ease-in-out z-1 ${!listView && "right-40"}`} src="/assets/bg/moon.svg" alt="" />

            <div className="relative z-0">
              <img src="/assets/bg/stars-left.svg" className="w-129 max-w-129 absolute right-0" alt="" />
            </div>
            <div className="z-0">
              <img src="/assets/bg/stars-summer.svg" className="w-142 max-w-142" alt="" />
            </div>
            <div className="relative z-0">
              <img src="/assets/bg/stars-right.svg" className="w-138 max-w-138 absolute left-0" alt="" />
            </div>
          </div>

          <div className="relative w-full h-full grid grid-rows-[auto_min-content] place-items-center">
            <div className="relative w-full z-0">

              <div className="relative w-90 mx-auto">
                <div className={`absolute top-0 mx-auto size-90 rounded-full z-0 back-circle-1 duration-600 ${currentId.module == 0 ? "opacity-100" : "opacity-0"}`}></div>
                <div className={`absolute top-0 mx-auto size-90 rounded-full z-0 back-circle-2 duration-600 ${currentId.module == 1 ? "opacity-100" : "opacity-0"}`}></div>
                <div className={`absolute top-0 mx-auto size-90 rounded-full z-0 back-circle-3 duration-600 ${currentId.module == 2 ? "opacity-100" : "opacity-0"}`}></div>
                <div className={`absolute top-0 mx-auto size-90 rounded-full z-0 back-circle-4 duration-600 ${currentId.module == 3 ? "opacity-100" : "opacity-0"}`}></div>
                <div className={`absolute top-0 mx-auto size-90 rounded-full z-0 back-circle-5 duration-600 ${currentId.module == 4 ? "opacity-100" : "opacity-0"}`}></div>
              </div>

              <div className="relative w-full max-w-120 py-15 mx-auto z-1">
                <div className="w-full text-center border-b-4 border-white/50 p-3">
                  <p className="font-bold">{audioInfo.module}</p>
                  <h2 className="pb-1">{audioInfo.day}</h2>
                  <p>{audioInfo.time == 0 ? "Morning" : "Evening"}</p>
                </div>

                <div>

                </div>
              </div>
            </div>

            <div className="w-full max-w-150 z-1">
              <AudioController audioInfo={audioInfo} />
            </div>
          </div>

        </div>

      </div>

    </div>
    </>
  );
}
