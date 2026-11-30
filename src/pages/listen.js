import Head from "next/head";
import { useState, useEffect } from "react";
import { Collapse, Slider } from "@mui/material";
import AudioPlayer from 'react-h5-audio-player';
import 'react-h5-audio-player/lib/styles.css';
import Nav from "@/components/nav";
import { Module1Icon,  Module2Icon,  Module3Icon, Module4Icon, Module5Icon,
         ChevronIcon, PlayIcon, PlayOutlineIcon, ListIcon, SettingsIcon, 
         PlayOIcon, PauseOIcon, Skip10BackwardOIcon, Skip10ForwardOIcon, VolumeUpOIcon, VolumeXOIcon } from "@/components/icons";
import { moduleData } from "../../public/assets/moduleData";

const smallViewSize = 40 * 18;

function loadFromLocal() {
  const rawSessionInfo = localStorage.getItem("sessionStatus");
  if (rawSessionInfo) {
    return JSON.parse(rawSessionInfo);
  }
  return false;
}

function writeToLocal(sessionStatus) {
  localStorage.setItem("sessionStatus", JSON.stringify(sessionStatus))
}

function Complete({status = 0, className}) {
  return <div className={`${className} rounded-full size-4 border-3 border-gold-0
                          ${status == 1 && "status-1"} ${status == 2 && "bg-gold-0"}`}></div>;
}

function ModuleList({visible, moduleData, sessionStatus, moduleId, currentId, setCurrentId}) {
  const [allExpanded, setAllExpanded] = useState(true);
  const [expanded, setExpanded] = useState(new Array(moduleData.days.length).fill(true))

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
    <SlidePanel visible={visible} className={`module-container bg-${moduleData.color}-3`}>
      <div className="h-full relative grid grid-min-t min-h-0">
        
        <div className={`bg-${moduleData.color}-3 rounded-t-lg w-full duration-200
                         min-h-0 sm:min-h-20`}>
          <div className={`bg-${moduleData.color}-2 rounded-lg w-full h-full px-5 flex items-center
                           hidden sm:flex`}>

            <button className="py-2 flex items-center text-left duration-200 cursor-pointer hover:opacity-70" 
                    aria-label={allExpanded ? "Collapse all in Module 1" : "Expand all in Module 1"}
                    onClick={toggleExpandAll}>
              <h2>{moduleData.name}</h2>
              <div className="flex flex-col mx-2 px-2">
                <ChevronIcon size={32} direction={allExpanded ? "down" : "up"} className="duration-200 -mb-2" />
                <ChevronIcon size={32} direction={allExpanded ? "up" : "down"} className="duration-200 -mt-1" />
              </div>
            </button>
            <Complete status={sessionStatus.status} className="ml-auto shrink-0" />
          </div>
        </div>

        <div className="relative h-full overflow-y-auto scrollbar-thumb-white/40">
          <div className={`days-container module-${moduleId}-days`}>
            { moduleData.days.map((day, idx) => {
              const currentDay = currentId.module == moduleId && currentId.day == idx;
              const status = sessionStatus.days[idx][0] && sessionStatus.days[idx][1] ? 2 : !sessionStatus.days[idx][0] && !sessionStatus.days[idx][1] ? 0 : 1;
              
              return (<div key={idx} className={`day w-full p-5 pt-3 border-b-3 last:border-b-0 border-white/25 ${!expanded[idx] && "pb-3"}`}>

                <div className="flex items-center">
                  <button className={`flex items-center text-left duration-200 ${!currentDay && "cursor-pointer hover:opacity-70"}`} 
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
                          className={`bg-${moduleData.color}-2 hover:bg-${moduleData.color}-25
                                      ${currentDay && currentId.time == 0 && "bg-white hover:bg-white text-teal-5"}
                                      mt-2 flex items-center w-full text-left cursor-pointer rounded-t-md py-3 px-4 duration-200 mb-1`}
                          disabled={!expanded[idx]}
                          onClick={() => setCurrentId({module: moduleId, day: idx, time: 0})}
                    >
                      <p>Morning</p>
                      { currentDay && (currentId.time == 0) ? 
                        <div className="ml-auto -mr-[2px]" aria-label="Playing...">
                          {sessionStatus.days[idx][0] ? 
                            <PlayIcon size={25} color={moduleData.colorHex[1]} />
                            : 
                            <PlayOutlineIcon size={25} color={moduleData.colorHex[1]} />
                          }
                        </div>
                        :
                        <Complete status={sessionStatus.days[idx][0] ? 2 : 0} className="ml-auto" />
                      }
                    </button>
                  <button type="button" 
                          className={`bg-${moduleData.color}-2 hover:bg-${moduleData.color}-25
                                      ${currentDay && currentId.time == 1 && "bg-white hover:bg-white text-teal-5"}
                                      flex items-center w-full text-left cursor-pointer rounded-b-md py-3 px-4 duration-200`}
                          disabled={!expanded[idx]}
                          onClick={() => setCurrentId({module: moduleId, day: idx, time: 1})}
                    >
                      <p>Evening</p>
                      { currentDay && (currentId.time == 1) ? 
                        <div className="ml-auto -mr-[2px]" aria-label="Playing...">
                          {sessionStatus.days[idx][1] ? 
                            <PlayIcon size={25} color={moduleData.colorHex[1]} />
                            : 
                            <PlayOutlineIcon size={25} color={moduleData.colorHex[1]} />
                          }
                        </div>
                        :
                        <Complete status={sessionStatus.days[idx][1] ? 2 : 0} className="ml-auto" />
                      }
                    </button>
                </div>
              </div>);

            })}
          </div>
        </div>
      </div>
    </SlidePanel>
    
  )
}

function SettingsPanel({visible, moduleData, setCurrentId, 
                        settings, setSettings, 
                        sessionStatus, setSessionStatus}) {
  const [selectedModuleId, setSelectedModuleId] = useState(0);
  const [selectedDayId, setSelectedDayId] = useState("00");

  useEffect(() => {
    if (!visible) {
      const latestSession = findLatestSession(sessionStatus);
      setSelectedModuleId(latestSession.module);
      setSelectedDayId(`${latestSession.day}${latestSession.time}`);
    }
  }, [sessionStatus])

  function setProgress(e) {
    e.preventDefault();
    const newSessionStatus = [
      { status: 0, days: [[false, false], [false, false], [false, false], [false, false], [false, false], [false, false]] },
      { status: 0, days: [[false, false], [false, false], [false, false], [false, false], [false, false], [false, false]] },
      { status: 0, days: [[false, false], [false, false], [false, false], [false, false], [false, false], [false, false]] },
      { status: 0, days: [[false, false], [false, false], [false, false], [false, false], [false, false], [false, false]] },
      { status: 0, days: [[false, false], [false, false], [false, false], [false, false], [false, false], [false, false]] },
    ]

    const newDayId = parseInt(selectedDayId[0]);
    const newTimeId = parseInt(selectedDayId[1]);

    for (let moduleIdx = 0; moduleIdx <= selectedModuleId; moduleIdx++) {
      let dayIdx = 0;
      for (dayIdx = 0; dayIdx < 6; dayIdx++) {
        if ((moduleIdx == selectedModuleId) && (dayIdx == newDayId)) {

          if (newTimeId == 0) {
            break;
          }
          if (newTimeId == 1) {
            newSessionStatus[moduleIdx].days[dayIdx][0] = true;
            break;
          }

        }

        newSessionStatus[moduleIdx].days[dayIdx][0] = true;
        newSessionStatus[moduleIdx].days[dayIdx][1] = true;
      }

      if ((dayIdx == 6) && (moduleIdx < selectedModuleId)) {
        newSessionStatus[moduleIdx].status = 2;
      } else if (moduleIdx == selectedModuleId) {
        if (dayIdx == 0) {
          if (newSessionStatus[moduleIdx].days[dayIdx][0]) {
            newSessionStatus[moduleIdx].status = 1;
          }
        } else {
          newSessionStatus[moduleIdx].status = 1;
        }
        
      }
    }

    const newCurrentId = {module: selectedModuleId, day: newDayId, time: newTimeId};

    setSessionStatus(newSessionStatus);
    setCurrentId(newCurrentId);
    
  }

  function setTextSize(newSize) {
    setSettings({...settings, textSize: newSize});
    localStorage.setItem("textSize", newSize);
  }

  function setMusic(newState) {
    setSettings({...settings, music: newState});
    localStorage.setItem("music", newState);
  }

  return (
    <SlidePanel visible={visible} className="bg-teal-3">
      <div className="h-full overflow-y-auto">
        <div className="hidden sm:block px-5 py-4">
          <h2>Settings</h2>
        </div>
        <div className="p-5 pt-4 sm:border-t-3 border-white/50">
          <h4 className="font-bold mb-1">Set Progress</h4>
          <p className="!text-sm/4 mb-1">Mark all sessions prior to the selected session as complete.</p>
          <form onSubmit={setProgress} className="flex flex-wrap items-end">
            <div className="mr-4">
              <label htmlFor="module-select" className="text-sm uppercase font-bold">Module</label>
              <br/>
              <select id="module-select" name="module-select" 
                      className="py-2 px-3 border-white/50 border-3 rounded-lg duration-200 cursor-pointer hover:border-white/75 active:opacity-80"
                      value={selectedModuleId} onChange={e => { setSelectedModuleId(e.target.value); setSelectedDayId("00"); }}>
                { moduleData.map((module, idx) => {
                  return <option key={"module-" + idx} value={idx}>{module.name}</option>
                })}
              </select>
            </div>

            <div className="mr-4">
              <label htmlFor="day-select" className="text-sm uppercase font-bold">Session</label>
              <br />
              <select id="day-select" name="day-select" 
                      className="w-full py-2 px-3 border-white/50 border-3 rounded-lg duration-200 cursor-pointer hover:border-white/75 active:opacity-80"
                      value={selectedDayId} onChange={e => { setSelectedDayId(e.target.value); }}
                      >
                { moduleData[selectedModuleId].days.map((day, idx) => {
                  return <>
                    <option value={idx + "0"}>{day.name}, Morning</option>
                    <option value={idx + "1"}>{day.name}, Evening</option>
                  </>
                })}
              </select>
            </div>

            <input type="submit" value="Set as active session" className="mt-2 py-2 px-3 w-full bg-teal-45 rounded-lg duration-200 cursor-pointer hover:bg-teal-5 active:bg-teal-4" />
          </form>
        </div>
        <div className="p-5 pt-4 border-t-3 border-white/50">
          <div>
            <h4 className="font-bold inline">Text Size</h4>
            <button type="button" className="text-sm mx-2 py-1 px-3 bg-teal-45 rounded-lg duration-200 cursor-pointer hover:bg-teal-5 active:bg-teal-4"
                    onClick={(e) => { setTextSize(18) }}>Reset</button>
          </div>
          <div className="flex items-center">
            {/* Default is 18. Min is 12. Max is 24? */}
            <span className="text-[16px]">Aa</span>
            <Slider aria-label="Text size slider" color="white" className="mx-4"
                    min={16} max={32} step={1}
                    value={settings.textSize} onChange={(e) => { setTextSize(e.target.value) }} />
            <span className="text-[32px]">Aa</span>
          </div>
        </div>
        <div className="p-5 pt-4 border-t-3 border-white/50">
          <h4 className="font-bold">Audio Options</h4>
          <div className="mt-1 grid grid-cols-2 bg-teal-3 rounded-lg">
            <button type="radio" className={`py-2 rounded-s-lg duration-200 border-5 border-e-0 border-teal-45
                                             ${settings.music ? "bg-teal-45" : "cursor-pointer hover:bg-teal-4 "}`}
                    aria-checked={settings.music}
                    onClick={() => {setMusic(true)}}>
              Music On
            </button>
            <button type="radio" className={`py-2 rounded-e-lg duration-200 border-5 border-s-0 border-teal-45
                                             ${!settings.music ? "bg-teal-45" : "cursor-pointer hover:bg-teal-4"}`}
                    aria-checked={!settings.music}
                    onClick={() => {setMusic(false)}}>
              Music Off
            </button>
          </div>
        </div>
      </div>
    </SlidePanel>
  )
}

function SlidePanel({visible, children, className}) {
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
    <div className={`${className} ${rendered ? "block" : "hidden"} ${opaque ? "opacity-100 left-0 z-10 ease-in" : "opacity-0 -left-3 z-1 ease-out"}
                    absolute top-0
                    rounded-lg w-full h-full duration-400`}
        onTransitionEnd={handleTransitionEnd}>
          {children}
    </div>
  )
}

function AudioPanel({audioInfo, currentId, textSize, sessionStatus, setSessionStatus}) {
  const [onCurrentTime, setOnCurrentTime] = useState(true);
  const [scrolled, setScrolled] = useState(false);

  function handleOnEnd() {
    updateSessionStatus(currentId, true, sessionStatus, setSessionStatus);
  }

  function jumpToCurrent() {

  }

  function handleScroll(e) {
    const scrollTop = e.target.scrollTop;
    if (window.innerWidth < smallViewSize) {
      if (scrollTop == 0) {
        setScrolled(false);
      } else {
        setScrolled(true);
      }
    }
    
  }

  const completed = sessionStatus[currentId.module].days[currentId.day][currentId.time];

  const completeButton = (<button type="button" 
                                  aria-label={completed ? "Mark current session as incomplete" : "Mark current session as complete"}
                                  className={`rounded-full border-3 border-gold-0 size-5 cursor-pointer duration-200 hover:opacity-80 ${completed && "bg-gold-0"}`}
                                  onClick={() => {updateSessionStatus(currentId, !completed, sessionStatus, setSessionStatus)}}></button>)

  return (
    <div className="max-h-full min-h-0 relative grid grid-min-b place-items-center">
      <div className="relative w-full min-h-0 h-full max-w-150 grid grid-min-t justify-items-center">
      
        <div className={`w-full text-center p-3 z-0 flex flex-col items-center duration-600
                         ${scrolled ? "-mt-0" : "mt-0"}`}>
            <div className={`absolute w-90 mx-auto duration-600 z-0 ${scrolled ? "-mt-3" : "mt-0"}`}>
              <div className={`absolute top-0 mx-auto size-90 rounded-full z-0 back-circle-1 duration-600 ${currentId.module == 0 ? "opacity-100" : "opacity-0"}`}></div>
              <div className={`absolute top-0 mx-auto size-90 rounded-full z-0 back-circle-2 duration-600 ${currentId.module == 1 ? "opacity-100" : "opacity-0"}`}></div>
              <div className={`absolute top-0 mx-auto size-90 rounded-full z-0 back-circle-3 duration-600 ${currentId.module == 2 ? "opacity-100" : "opacity-0"}`}></div>
              <div className={`absolute top-0 mx-auto size-90 rounded-full z-0 back-circle-4 duration-600 ${currentId.module == 3 ? "opacity-100" : "opacity-0"}`}></div>
              <div className={`absolute top-0 mx-auto size-90 rounded-full z-0 back-circle-5 duration-600 ${currentId.module == 4 ? "opacity-100" : "opacity-0"}`}></div>
            </div>
          <div className={`relative duration-600 z-1 ${scrolled ? "pt-5" : "pt-12"}`}>
            <p className={`font-bold duration-600 overflow-hidden ${scrolled ? "h-0" : "h-6"}`}>{audioInfo.module}</p>
            <div className={`pb-1 duration-600  flex items-center h-auto ${scrolled ? "max-h-8" : "max-h-60"}`}>
              <h2 className={`duration-600 ${scrolled ? "text-lg! leading-6 w-55" : "leading-10 w-70"}`}>{audioInfo.day}</h2>
            </div>
            <p className={`duration-600 overflow-hidden ${scrolled ? "h-0" : "h-6"}`}>{audioInfo.time == 0 ? "Morning" : "Evening"}</p>
          </div>
        </div>

        <div className="relative max-w-130 px-2 sm:px-7 pt-7 pb-24 border-t-4 border-white/50 overflow-y-auto scrollbar-none z-1"
             onScroll={handleScroll}>
            <p style={{fontSize: textSize + "px"}}>
              <span className="read">Welcome to Pocket Pneuma!
              <br /><br/>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.</span> Morbi eu neque sed turpis lacinia lacinia. Curabitur vitae tellus sagittis, iaculis eros a, volutpat augue. In ac blandit ex. Nulla facilisi. Pellentesque pharetra tellus in ex viverra interdum. In lobortis justo ut laoreet lacinia. Mauris congue porttitor risus at pulvinar. Integer at lorem suscipit, efficitur lectus ut, posuere lorem.
              <br /><br/>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi eu neque sed turpis lacinia lacinia. Curabitur vitae tellus sagittis, iaculis eros a, volutpat augue. In ac blandit ex. Nulla facilisi. Pellentesque pharetra tellus in ex viverra interdum. In lobortis justo ut laoreet lacinia. Mauris congue porttitor risus at pulvinar. Integer at lorem suscipit, efficitur lectus ut, posuere lorem.
              <br /><br/>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi eu neque sed turpis lacinia lacinia. Curabitur vitae tellus sagittis, iaculis eros a, volutpat augue. In ac blandit ex. Nulla facilisi. Pellentesque pharetra tellus in ex viverra interdum. In lobortis justo ut laoreet lacinia. Mauris congue porttitor risus at pulvinar. Integer at lorem suscipit, efficitur lectus ut, posuere lorem.
              <br /><br/>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi eu neque sed turpis lacinia lacinia. Curabitur vitae tellus sagittis, iaculis eros a, volutpat augue. In ac blandit ex. Nulla facilisi. Pellentesque pharetra tellus in ex viverra interdum. In lobortis justo ut laoreet lacinia. Mauris congue porttitor risus at pulvinar. Integer at lorem suscipit, efficitur lectus ut, posuere lorem.
            
            </p>
          
        </div>
        <div className="deep-trans-gradient h-6 w-full absolute bottom-0 z-2"></div>

        <button type="button"
          className={`${onCurrentTime ? "hidden" : "block"} bg-teal-4 duration-400 cursor-pointer hover:bg-teal-3 active:bg-teal-2 py-2 px-3 rounded-lg mb-2 absolute bottom-0 right-0 z-3`}
          onClick={jumpToCurrent}
        >
          Jump to current time
        </button>
      </div>

      <div className="w-full max-w-150 z-1">
        <div className="p-3 py-4 rounded-lg bg-teal-4 w-full">
          <AudioPlayer
            src={`/${audioInfo.audio}`}
            autoPlayAfterSrcChange={false}
            className="my-audio"
            customIcons={{ play: PlayOIcon, pause: PauseOIcon, 
                          forward: Skip10ForwardOIcon, rewind: Skip10BackwardOIcon,
                          volume: VolumeUpOIcon, volumeMute: VolumeXOIcon }}
            progressJumpSteps={{ backward: 10000, forward: 10000 }}
            customAdditionalControls={[completeButton]}
            onEnded={handleOnEnd}
          />
        </div>
      </div>
    </div>
  )
}

function updateSessionStatus(currentId, newStatus, sessionStatus, setSessionStatus) {
  const newSessionStatus = sessionStatus;
  newSessionStatus[currentId.module].days[currentId.day][currentId.time] = newStatus;


  let allTrue = true;
  let hasTrue = false;
  for (let day of newSessionStatus[currentId.module].days) {
    allTrue = allTrue && day[0] && day[1];
    hasTrue = hasTrue || day[0] || day[1];
    console.log(day);
    console.log(allTrue);
    console.log(hasTrue);
  }

  console.log(newSessionStatus[currentId.module]);
  

  if (allTrue && hasTrue) {
    newSessionStatus[currentId.module].status = 2;
  } else if (hasTrue) {
    newSessionStatus[currentId.module].status = 1;
  } else {
    newSessionStatus[currentId.module].status = 0;
  }

  setSessionStatus([...newSessionStatus]);
}

function findLatestSession(sessionStatus) {
  for (let moduleIdx = 0; moduleIdx < 6; moduleIdx++) {
    for (let dayIdx = 0; dayIdx < 6; dayIdx++) {
      if (!sessionStatus[moduleIdx].days[dayIdx][0]) {
        return {module: moduleIdx, day: dayIdx, time: 0};
      }
      if (!sessionStatus[moduleIdx].days[dayIdx][1]) {
        return {module: moduleIdx, day: dayIdx, time: 1};
      }
    }
  }
  return {module: 5, day: 5, time: 1};
}

export default function Listen() {
  const [moduleId, setModuleId] = useState(0);
  const [currentId, setCurrentId] = useState({module: 0, day: 0, time: 0});
  const [listView, setListView] = useState(true);
  const [audioInfo, setAudioInfo] = useState({module: null, day: null, time: null, audio: null});
  const [sessionStatus, setSessionStatus] = useState([
    { status: 0, days: [[false, false], [false, false], [false, false], [false, false], [false, false], [false, false]] },
    { status: 0, days: [[false, false], [false, false], [false, false], [false, false], [false, false], [false, false]] },
    { status: 0, days: [[false, false], [false, false], [false, false], [false, false], [false, false], [false, false]] },
    { status: 0, days: [[false, false], [false, false], [false, false], [false, false], [false, false], [false, false]] },
    { status: 0, days: [[false, false], [false, false], [false, false], [false, false], [false, false], [false, false]] },
  ]);
  const [settings, setSettings] = useState({textSize: 18, music: true})
  const [textSize, setTextSize] = useState(18);

  useEffect(() => {
    const localSessionStatus = loadFromLocal();
    if (localSessionStatus) {
      setSessionStatus(localSessionStatus);

      setCurrentId(findLatestSession(localSessionStatus))
    }

    const updatedSettings = {textSize: 18, music: true};
    const localTextSize = localStorage.getItem("textSize");
    if (localTextSize) {
      updatedSettings.textSize = Number(localTextSize);
    }
    const localMusic = localStorage.getItem("music");
    if (localMusic == "false") {
      updatedSettings.music = false;
    }
    setSettings(updatedSettings);
    
  }, [])

  useEffect(() => {
    const currentDay = moduleData[currentId.module].days[currentId.day];
    setAudioInfo({
      module: moduleData[currentId.module].name,
      day: currentDay.name,
      time: currentId.time,
      audio: currentId.time == 0 ? currentDay.morning : currentDay.evening
    })
  }, [currentId])

  useEffect(() => { writeToLocal(sessionStatus) }, [sessionStatus])

  const changeModule = (id) => {
    setModuleId(id);
  }

  // let loadClasses = "text-teal-5";
  // moduleData.forEach((module) => {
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

    <Nav title page="listen"/>

    <span className={"text-teal-5 bg-teal-45 text-gold-1 text-green-1 text-silver-1 text-blue-1 text-pink-1 bg-gold-0 bg-gold-1 bg-gold-2 bg-gold-25 bg-gold-3 hover:bg-gold-0 hover:bg-gold-1 hover:bg-gold-2 hover:bg-gold-25 hover:bg-gold-3 bg-green-0 bg-green-1 bg-green-2 bg-green-25 bg-green-3 hover:bg-green-0 hover:bg-green-1 hover:bg-green-2 hover:bg-green-25 hover:bg-green-3 bg-silver-0 bg-silver-1 bg-silver-2 bg-silver-25 bg-silver-3 hover:bg-silver-0 hover:bg-silver-1 hover:bg-silver-2 hover:bg-silver-25 hover:bg-silver-3 bg-blue-0 bg-blue-1 bg-blue-2 bg-blue-25 bg-blue-3 hover:bg-blue-0 hover:bg-blue-1 hover:bg-blue-2 hover:bg-blue-25 hover:bg-blue-3 bg-pink-0 bg-pink-1 bg-pink-2 bg-pink-25 bg-pink-3 hover:bg-pink-0 hover:bg-pink-1 hover:bg-pink-2 hover:bg-pink-25 hover:bg-pink-3"}>
      </span>
    
    <div className={`morning-time size-full fixed top-0`}>

      


      <div className="grid lg:grid-cols-[min-content_minmax(0,1fr)] min-h-0 w-full p-2 sm:p-5 pt-20 sm:pt-27 h-full duration-200">
        <button type="button" 
                className={`fixed block p-4 rounded-lg cursor-pointer duration-400 ease-in-out size-17 z-15
                            ${listView ? "opacity-0" : "opacity-100"} 
                            ${(!listView && (currentId.time == 1)) ? "bg-teal-4 hover:bg-teal-3 active:bg-teal-3" : "bg-teal-5 hover:bg-teal-45 active:bg-teal-45" }`}
                style={{transition: "all 0.4s, opacity 0.4s ease 0.9s"}}
                aria-label="Open modules"
                disabled={listView}
                onClick={toggleListView}>
          <ListIcon color="white" size={39} className="pt-[3px]" />
        </button>

        <Collapse id="module-container-container-container" in={listView} orientation="horizontal" 
                  className={`absolute lg:relative lg:h-full z-20 ${listView && "mr-5"}`} timeout={800}>
          <div className={`module-view rounded-lg relative h-full overflow-hidden min-w-0 min-h-0`}>

            {/* background gradient changes */}
            <div className={`size-full bg-teal-4 duration-800 z-0 absolute ${(!listView && (currentId.time == 1)) ? "opacity-100" : "opacity-0"}`}></div>
            
            {/* Actual view content */}
            <div className="p-0 sm:p-7 pt-3 sm:pt-5 grid grid-min-t gap-x-5 gap-y-2
                            min-w-0 min-h-0 max-w-full h-full
                            relative z-1">
              
              {/* Top bar */}
              <div className="col-span-2 px-3 sm:px-0 duration-200">

                <div className="hidden sm:flex items-center">
                  <h1 className="">Listen</h1>

                  <button type="button" className="ml-auto block rounded-full cursor-pointer duration-200 hover:bg-white/25 active:bg-white/50"
                          aria-label="Close modules"
                          onClick={toggleListView}>
                    <ChevronIcon size={44} className="pr-1" />
                  </button>
                </div>

                <div className="block sm:hidden">
                  <div className="flex items-center">
                    <h2 className="">{moduleData[moduleId]?.name || "Settings"}</h2>

                    <button type="button" className="ml-auto block rounded-full cursor-pointer duration-200 hover:bg-white/25 active:bg-white/50"
                            aria-label="Close modules"
                            onClick={toggleListView}>
                    <ChevronIcon size={44} className="pr-1" />
                  </button>
                </div>

                  <div className="flex items-center">
                    <button type="button" className={`mr-1 block rounded-full cursor-pointer duration-200 hover:bg-white/25 active:bg-white/5`}
                          aria-label="Module 1"
                          onClick={() => changeModule(0)}>
                      <Module1Icon size={54} color={moduleId == 0 ? "#FFC03A" : "#00ABAB"} className="p-1"/>
                    </button>
                    <button type="button" className={`mr-1 block rounded-full cursor-pointer duration-200 hover:bg-white/25 active:bg-white/5`}
                            aria-label="Module 2"
                            onClick={() => changeModule(1)}>
                      <Module2Icon size={54} color={moduleId == 1 ? "#00E78A" : "#00ABAB"} className="p-1"/>
                    </button>
                    <button type="button" className={`mr-1 block rounded-full cursor-pointer duration-200 hover:bg-white/25 active:bg-white/5`}
                            aria-label="Module 3"
                            onClick={() => changeModule(2)}>
                      <Module3Icon size={54} color={moduleId == 2 ? "#E6D3F3" : "#00ABAB"} className="p-1"/>
                    </button>
                    <button type="button" className={`mr-1 block rounded-full cursor-pointer duration-200 hover:bg-white/25 active:bg-white/5`}
                            aria-label="Module 4"
                            onClick={() => changeModule(3)}>
                      <Module4Icon size={54} color={moduleId == 3 ? "#4683E5" : "#00ABAB"} className="p-1"/>
                    </button>
                    <button type="button" className={`mr-1 block rounded-full cursor-pointer duration-200 hover:bg-white/25 active:bg-white/5`}
                            aria-label="Module 5"
                            onClick={() => changeModule(4)}>
                      <Module5Icon size={54} color={moduleId == 4 ? "#FF7988" : "#00ABAB"} className="p-1"/>
                    </button>

                    <button type="button" className={`ml-auto block rounded-full cursor-pointer duration-200 hover:bg-white/25 active:bg-white/5`}
                          aria-label="Settings"
                          onClick={() => changeModule(null)}>
                    <SettingsIcon size={54} color={moduleId == null ? "#29D6DE" : "#00ABAB"} className="p-2" />
                  </button>
                  </div>
                </div>
              </div>

              {/* Side Bar */}
              <div className="bg-teal-3 rounded-lg hidden sm:flex flex-col">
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

                <button type="button" className={`mt-auto ${iconClass} ${moduleId == null && "bg-teal-4"}`}
                        aria-label="Settings"
                        onClick={() => changeModule(null)}>
                  <SettingsIcon size={54} color={moduleId == null ? "#29D6DE" : "#FFFFFF"} className="p-2"/>
                </button>
              </div>

              {/* Content */}
              <div id="module-container-container" className="relative mx-2 mb-2 sm:m-0 col-span-2 sm:col-span-1">
                <ModuleList visible={moduleId == 0} moduleData={moduleData[0]} sessionStatus={sessionStatus[0]} moduleId={0} currentId={currentId} setCurrentId={setCurrentId} />
                <ModuleList visible={moduleId == 1} moduleData={moduleData[1]} sessionStatus={sessionStatus[1]} moduleId={1} currentId={currentId} setCurrentId={setCurrentId} />
                <ModuleList visible={moduleId == 2} moduleData={moduleData[2]} sessionStatus={sessionStatus[2]} moduleId={2} currentId={currentId} setCurrentId={setCurrentId} />
                <ModuleList visible={moduleId == 3} moduleData={moduleData[3]} sessionStatus={sessionStatus[3]} moduleId={3} currentId={currentId} setCurrentId={setCurrentId} />
                <ModuleList visible={moduleId == 4} moduleData={moduleData[4]} sessionStatus={sessionStatus[4]} moduleId={4} currentId={currentId} setCurrentId={setCurrentId} />
                <SettingsPanel visible={moduleId == null} moduleData={moduleData} setCurrentId={setCurrentId} 
                                sessionStatus={sessionStatus} setSessionStatus={setSessionStatus}
                                settings={settings} setSettings={setSettings}/>
              </div>

            </div>

          </div>
        </Collapse>

        <div className="min-h-0 relative z-10">

          <div>
            <div className="size-full fixed top-0 left-0">
              <div className={`evening-time z-0 size-full fixed top-0 duration-600 opacity-0 ${currentId.time == 1 && "opacity-100"} `}></div>
            </div>

            <div className={`stars-bg size-full absolute duration-800 ease-in-out grid grid-cols-[auto_550px_auto]
                          ${currentId.time == 1 ? "rotate-0 -top-8 left-0 opacity-100" : "-rotate-5 -top-25 left-25 opacity-0"}`}>

              <img className={`absolute duration-800 top-10 sm:top-20 ease-in-out z-1 ${listView ? "right-0 sm:right-20 lg:right-15" : "right-0 sm:right-20 lg:right-40"}`} src="/assets/bg/moon.svg" alt="" />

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

            <div className="size-full fixed top-0 left-0">            
              <div className={`size-full fixed duration-600 ${currentId.time == 0 ? listView ? "top-0 sm:-top-10 lg:top-0" : "top-0 sm:-top-10" : "top-50"}`}>
                <img className="absolute bottom-10 -right-45 xl:-right-25 duration-600" src="/assets/bg/sun.svg" alt="" />
              </div>
              
              <div className={`w-full fixed right-0 duration-600 ${listView ? "bottom-0 lg:-bottom-10" : "bottom-0"}`}>
                <svg width="1728" height="282" viewBox="0 0 1728 282" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M6.6145e-05 103.291C197.5 103.291 1039.5 0 1728 0C1728 106.57 1728 282 1728 282H6.6145e-05C6.6145e-05 282 -8.26812e-05 211.5 6.6145e-05 103.291Z" fill="#042F38"/>
                </svg>
              </div>
            </div>
          </div>

          <AudioPanel audioInfo={audioInfo} currentId={currentId} textSize={settings.textSize}
                      sessionStatus={sessionStatus} setSessionStatus={setSessionStatus} />

        </div>

      </div>

    </div>
    </>
  );
}
