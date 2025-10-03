import React, { useEffect, useState, useRef } from 'react'
import { AiOutlineMessage, AiOutlinePlus } from 'react-icons/ai'
import { GrEmoji } from 'react-icons/gr'
import { IoSend } from 'react-icons/io5'
import { FaList } from 'react-icons/fa'
import { Link, useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { add_friend, send_message, updateMessage, messageClear } from '../../store/reducers/chat.reducer'
import toast from 'react-hot-toast'
import { FRONTEND_URL } from '../../utils/config'
import { socket } from '../../utils/utils'
import { PiChecksBold } from "react-icons/pi"
import { GiCheckMark } from "react-icons/gi"

const Chat = () => {

    const scrollRef = useRef()

    const dispatch = useDispatch()
    const { sellerId } = useParams()
    const [text, setText] = useState('')
    const [receverMessage, setReceverMessage] = useState('')
    const [activeSeller, setActiveSeller] = useState([])
    const { userInfo } = useSelector(state => state.auth)
    const { fd_messages, currentFd, my_friends, successMessage } = useSelector(state => state.chat)

    const playNotificationSound = () => {
        const audio = new Audio('/sounds/notification.mp3');
        audio.play().catch((e) => {
            // In case browser blocks autoplay
            console.warn('Sound play was blocked:', e);
        });
    };

    useEffect(() => {
        socket.emit('add_user', userInfo.id, userInfo)
    }, [userInfo])

    useEffect(() => {
        dispatch(add_friend({
            sellerId: sellerId || "",
            userId: userInfo.id
        }))
    }, [sellerId, dispatch, userInfo.id])

    const send = () => {
        if (text.trim()) {
            dispatch(send_message({
                userId: userInfo.id,
                text,
                sellerId,
                name: userInfo.name
            }))
            setText('')
        }
    }

    useEffect(() => {
        socket.on('seller_message', msg => {
            setReceverMessage(msg)
        })
        socket.on('activeSeller', (sellers) => {
            setActiveSeller(sellers)
        })
    }, [])


    useEffect(() => {
        if (successMessage) {
            socket.emit('send_customer_message', fd_messages[fd_messages.length - 1])
            dispatch(messageClear())
        }
    }, [successMessage, dispatch, fd_messages])

    useEffect(() => {
        if (receverMessage) {
            playNotificationSound();
            if (sellerId === receverMessage.senderId && userInfo.id === receverMessage.receverId) {
                dispatch(updateMessage(receverMessage))
            } else {
                toast.success(`${receverMessage.senderName} sent a message`);
                dispatch(messageClear())
            }
        }
    }, [receverMessage, dispatch, sellerId, userInfo.id])

    useEffect(() => {
        if (userInfo?.id && sellerId) {
            socket.emit('mark_customer_messages_seen', {
                customerId: userInfo.id,
                sellerId
            });
        }
    }, [userInfo.id, sellerId]);

    // Listen for when seller gets read confirmation
    useEffect(() => {
        socket.on('seller_read_your_messages', ({ by }) => {
            console.log(`Your messages were seen by seller with ID ${by}`);
        });

        // Optional: Clean up listener on unmount
        return () => {
            socket.off('seller_read_your_messages');
        };
    }, []);


    useEffect(() => {
        scrollRef.current?.scrollIntoView({ behavior: 'smooth' })
    }, [fd_messages])


    const [show, setShow] = useState(false)

    return (
        <div className="bg-white p-3 rounded-md">
            <div className="w-full flex relative flex-col lg:flex-row">
                {/* Sidebar */}
                <div
                    className={`absolute lg:static bg-white transition-all duration-300 h-full z-10 w-[250px] max-w-full ${show ? 'left-0' : '-left-[350px]'
                        }`}
                >
                    <div className="flex justify-center gap-3 items-center text-slate-600 text-xl h-[50px] border-b">
                        <span><AiOutlineMessage /></span>
                        <span>Select chat</span>
                    </div>
                    <div className="w-full flex flex-col bg-slate-200 text-slate-600 py-4 h-[400px] overflow-y-auto pr-3 rounded-l-md">
                        {my_friends.map((f, i) => (
                            <Link
                                to={`/dashboard/chat/${f.fdId}`}
                                key={i}
                                className="flex gap-2 justify-start items-center pl-2 py-[5px] hover:bg-slate-300 transition"
                            >
                                <div className="w-[30px] h-[30px] rounded-full relative">
                                    {activeSeller.some((c) => c.sellerId === f.fdId) && (
                                        <div className="w-[10px] h-[10px] rounded-full bg-green-500 absolute right-0 bottom-0"></div>
                                    )}
                                    <img
                                        src={f.image || `${FRONTEND_URL}/images/user.png`}
                                        alt=""
                                        className="w-full h-full rounded-full"
                                    />
                                </div>
                                <span className="capitalize text-sm font-bold">{f.name}</span>
                            </Link>
                        ))}
                    </div>
                </div>

                {/* Chat Area */}
                <div className="lg:w-[calc(100%-250px)] w-full mt-[60px] lg:mt-0">
                    {currentFd ? (
                        <div className="w-full h-full">
                            {/* Chat Header */}
                            <div className="flex justify-between items-center text-slate-600 text-xl h-[50px] border-b px-2">
                                <div className="flex gap-2 items-center">
                                    <div className="w-[30px] h-[30px] rounded-full relative">
                                        {activeSeller.some((c) => c.sellerId === currentFd.fdId) && (
                                            <div className="w-[10px] h-[10px] rounded-full bg-green-500 absolute right-0 bottom-0"></div>
                                        )}
                                        <img
                                            src={currentFd.image || `${FRONTEND_URL}/images/user.png`}
                                            alt=""
                                            className="w-full h-full rounded-full"
                                        />
                                    </div>
                                    <span className="uppercase font-semibold text-lg">{currentFd.name}</span>
                                </div>
                                <div
                                    onClick={() => setShow(!show)}
                                    className="w-[35px] md:hidden flex cursor-pointer h-[35px] rounded-sm justify-center items-center bg-sky-600 text-white"
                                >
                                    <FaList />
                                </div>
                            </div>

                            {/* Chat Messages */}
                            <div className="h-[400px] w-full bg-slate-100 p-3 overflow-y-auto rounded-md">
                                <div className="w-full h-full flex flex-col gap-3">
                                    {fd_messages.map((m, i) => {
                                        const isSender = currentFd?.fdId === m.receverId;
                                        return (
                                            <div
                                                key={i}
                                                ref={scrollRef}
                                                className={`w-full flex gap-2 ${isSender ? 'justify-end' : 'justify-start'
                                                    } items-center text-[14px]`}
                                            >
                                                <img
                                                    className="w-[30px] h-[30px] rounded-full"
                                                    src={
                                                        isSender
                                                            ? currentFd.image || `${FRONTEND_URL}/images/user.png`
                                                            : `${FRONTEND_URL}/images/admin.jpg`
                                                    }
                                                    alt=""
                                                />
                                                <div className="flex flex-row items-center gap-2 max-w-[75%]">
                                                    <span
                                                        className={`block break-words px-2 py-1 text-white rounded-md ${isSender ? 'bg-cyan-500' : 'bg-purple-500'
                                                            }`}
                                                    >
                                                        {m.message}
                                                    </span>
                                                    <div className="flex items-center gap-1 mt-1 text-[12px] text-gray-600">
                                                        <span>
                                                            {new Date(m.createdAt).toLocaleTimeString([], {
                                                                hour: '2-digit',
                                                                minute: '2-digit',
                                                            })}
                                                        </span>
                                                        {isSender &&
                                                            (m.status === 'seen' ? (
                                                                <PiChecksBold size={16} className="text-green-500" />
                                                            ) : (
                                                                <GiCheckMark size={14} className="text-gray-900" />
                                                            ))}
                                                    </div>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Input Area */}
                            <div className="flex p-2 justify-between items-center w-full mt-2">
                                <div className="w-[40px] h-[40px] border p-2 justify-center items-center flex rounded-full">
                                    <label className="cursor-pointer">
                                        <AiOutlinePlus />
                                        <input className="hidden" type="file" />
                                    </label>
                                </div>
                                <div className="border h-[40px] p-0 ml-2 w-[calc(100%-90px)] rounded-full relative">
                                    <input
                                        value={text}
                                        onChange={(e) => setText(e.target.value)}
                                        type="text"
                                        placeholder="input message"
                                        className="w-full rounded-full h-full outline-none p-3"
                                    />
                                    <div className="text-2xl right-2 top-2 absolute">
                                        <GrEmoji />
                                    </div>
                                </div>
                                <div className="w-[40px] p-2 justify-center items-center rounded-full">
                                    <div onClick={send} className="text-2xl cursor-pointer">
                                        <IoSend />
                                    </div>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div
                            onClick={() => setShow(true)}
                            className="w-full flex justify-center items-center text-lg font-bold text-slate-600 h-[400px]"
                        >
                            <span>Select seller</span>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default Chat