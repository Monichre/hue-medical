'use client'
import {cn} from '@/lib/utils'
import zenith from '@/public/zenith.jpeg'
import {AnimatePresence, motion} from 'framer-motion'
import {CheckCircle2, Loader, ChevronLeft, ChevronRight} from 'lucide-react'
import Image from 'next/image'
import React, {ChangeEvent, FormEvent, useState} from 'react'

const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

const getDaysInMonth = (month: number, year: number): number => {
  return new Date(year, month + 1, 0).getDate()
}

type User = {
  username: string
  email: string
}

const Booking = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [isSelected, setIsSelected] = useState('')
  const [user, setUser] = useState<User>({
    username: '',
    email: '',
  })
  const [loading, setLoading] = useState(false)
  const [isConfirmed, setIsConfirmed] = useState(false)
  const [isActive, setIsActive] = useState(0)

  const bookingVariant = {
    initial: {
      opacity: 0,
      y: -200,
    },
    animate: {
      opacity: 1,
      y: -320,
      transition: {
        type: 'spring' as const,
        stiffness: 260,
        damping: 20,
        delay: 0.2,
      },
    },
    exit: {
      opacity: 0,
      y: -180,
      transition: {
        duration: 0.2,
      },
    },
  }

  const times = ['1:00pm', '2:00pm', '3:00pm', '4:00pm']
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']

  const onChange = (event: ChangeEvent<HTMLInputElement>) => {
    const {name, value} = event.target

    setUser((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()

    try {
      setLoading(true)

      // validate form
      if (!username || !email) {
        throw new Error('Please fill out all fields')
      }
      // make some fake async call with promise for 5
      await new Promise((resolve) => setTimeout(resolve, 3000))

      setIsConfirmed(true)
      setTimeout(() => {
        setIsOpen(false)
      }, 2000)
    } catch (error: any) {
    } finally {
      setLoading(false)
    }
  }

  const {username, email} = user

  return (
    <div className='h-full flex items-end justify-center w-full'>
      <svg
        xmlns='http://www.w3.org/2000/svg'
        version='1.1'
        className='absolute'
      >
        <defs>
          <filter id='goo'>
            <feGaussianBlur
              in='SourceGraphic'
              stdDeviation='10'
              result='blur'
            />
            <feColorMatrix
              in='blur'
              mode='matrix'
              values='1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 19 -9'
              result='goo'
            />
            <feComposite in='SourceGraphic' in2='goo' operator='atop' />
          </filter>
        </defs>
      </svg>
      <div
        style={{
          filter: 'url(#goo)',
        }}
      >
        <AnimatePresence>
          {isOpen && (
            <motion.div
              className='h-[300px] bg-primary text-primary-foreground  absolute rounded-3xl overflow-hidden -z-10 w-[500px] p-5 mx-auto '
              variants={bookingVariant}
              initial='initial'
              animate='animate'
              exit='exit'
            >
              <AnimatePresence>
                {isSelected.length === 0 && (
                  <motion.div
                    exit={{
                      opacity: 0,
                      y: -100,
                      transition: {
                        duration: 0.2,
                      },
                    }}
                    className='w-full h-full gap-10 flex'
                  >
                    <div className='flex-1'>
                      <div className='w-full flex items-center justify-between text-primary-foreground/50'>
                        <p>
                          Wed <span>21</span>
                        </p>
                      </div>
                      <div className='grid grid-cols-5 gap-3 text-primary-foreground/80'>
                        {days.map((day) => {
                          // some code here

                          return (
                            <motion.button
                              key={day}
                              className='py-1.5 rounded-xl flex-1'
                            >
                              {day}
                            </motion.button>
                          )
                        })}
                      </div>
                      <div className='grid grid-cols-5 gap-3'>
                        {Array.from({length: 20}).map((_, index) => {
                          //some code here

                          return (
                            <div
                              key={index}
                              className={cn(
                                'h-10 w-10 text-primary-foreground center rounded-xl cursor-pointer hover:bg-white/20 transition-all duration-150',
                                isActive === index &&
                                  'bg-white/50 hover:bg-background'
                              )}
                              onClick={() => {
                                setIsActive(index)
                              }}
                            >
                              {index + 1}
                            </div>
                          )
                        })}
                      </div>
                    </div>
                    <div className='flex-[0.6] bg-primary flex flex-col gap-10'>
                      <div className='w-full flex items-center justify-between text-primary-foreground/50'>
                        <p>
                          Wed <span>21</span>
                        </p>
                      </div>

                      <div className='flex flex-col gap-4 '>
                        {times.map((time) => {
                          // some code here

                          return (
                            <motion.button
                              whileTap={{
                                scale: 0.9,
                              }}
                              onClick={() => setIsSelected(time)}
                              key={time}
                              className='bg-secondary backdrop-blur text-black dark:text-white px-4 py-1.5 rounded-xl'
                            >
                              {time}
                            </motion.button>
                          )
                        })}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
              <AnimatePresence>
                {isSelected && (
                  <motion.div
                    className='text-primary-foreground h-full w-full flex gap-2'
                    initial={{
                      y: -0,
                      opacity: 0,
                    }}
                    animate={{
                      y: isConfirmed ? -400 : 0,
                      opacity: 1,
                      transition: {
                        duration: 0.5,
                      },
                    }}
                    exit={{
                      opacity: 0,
                      y: -100,
                      transition: {
                        duration: 0.2,
                      },
                    }}
                  >
                    <div className='flex flex-[.65] flex-col space-y-4 text-primary-foreground/90'>
                      <h1 className='textw'>Confirm your booking</h1>
                      <div className='space-y-2'>
                        <div className='flex gap-2 items-center'>
                          <div className='h-10 w-10 rounded-full relative overflow-hidden'>
                            <Image src={zenith} alt='Bossadi zenith' fill />
                          </div>
                          <span className='font-semibold'>Bossadi Zenith</span>
                        </div>
                        <h2 className='flex flex-col gap-2'>
                          <span> Monday, August {isActive + 1} 2024</span>{' '}
                          <span className='text-lg text-muted-foreground'>
                            {isSelected}
                          </span>
                        </h2>
                      </div>
                    </div>
                    <div className='flex flex-1'>
                      <form
                        onSubmit={handleSubmit}
                        className='flex flex-col gap-5 w-full'
                      >
                        <div className='flex flex-col gap-2'>
                          <label
                            htmlFor='name'
                            className='font-medium text-primary-foreground/70'
                          >
                            Your name
                          </label>
                          <input
                            type='text'
                            id='name'
                            name='username'
                            value={username}
                            onChange={onChange}
                            required
                            disabled={loading}
                            className='h-14 rounded-xl disabled:opacity-50 disabled:cursor-not-allowed bg-transparent border-2 px-5 text-primary-foreground/70 outline-none border-background'
                            placeholder='Your name'
                          />
                        </div>
                        <div className='flex flex-col gap-2  w-full'>
                          <label
                            htmlFor='name'
                            className='font-medium text-primary-foreground/70'
                          >
                            Your email
                          </label>
                          <input
                            type='email'
                            id='name'
                            name='email'
                            value={email}
                            onChange={onChange}
                            required
                            placeholder='Your email'
                            disabled={loading}
                            className='h-14 rounded-xl disabled:opacity-50 disabled:cursor-not-allowed bg-transparent border-2 px-5 text-primary-foreground/70 outline-none border-background'
                          />
                        </div>
                        <motion.button
                          type='submit'
                          disabled={loading}
                          className='bg-background dark:text-white text-black flex items-center gap-2  justify-center px-4 h-14 rounded-xl disabled:opacity-50 disabled:cursor-not-allowed'
                        >
                          {loading && (
                            <Loader className='animate-spin h-4 w-4' />
                          )}{' '}
                          Book Now
                        </motion.button>
                      </form>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
              <AnimatePresence>
                {isConfirmed && (
                  <motion.div
                    initial={{
                      opacity: 0,
                    }}
                    animate={{
                      y: 0,
                      opacity: 1,
                    }}
                    className='h-full w-full black absolute top-0 left-0 flex flex-col gap-4 items-center justify-center'
                  >
                    <CheckCircle2
                      className='text-primary-foreground'
                      fill='white'
                      stroke='black'
                    />
                    <h1 className='text-primary-foreground font-bold flex flex-col text-center text-xl'>
                      <span>Booking confirmed!</span>
                      <span>Looking forward to chatting!</span>
                    </h1>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>

        <div className='h-20 flex items-center justify-center'>
          <div className='flex items-center justify-between bg-primary rounded-2xl mx-auto z-10  p-1 w-[500px] px-2.5'>
            <motion.div
              animate={{
                height: 50,
              }}
              className='bg-primary bg-black rounded-lg max-w-[50px] min-w-[50px] flex items-center justify-center'
            >
              <div className='h-4 rounded w-4 bg-white dark:bg-black rotate-45' />
            </motion.div>

            <motion.button
              className='bg-secondary text-black dark:text-white px-4 py-1.5 rounded-xl'
              onClick={() => setIsOpen((prev) => !prev)}
            >
              Book a call
            </motion.button>
          </div>
        </div>
      </div>
    </div>
  )
}

const Calendar = () => {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [direction, setDirection] = useState<'next' | 'prev'>('next')

  // Get the total days for the current, previous, and next months
  const daysInCurrentMonth = getDaysInMonth(
    currentDate.getMonth(),
    currentDate.getFullYear()
  )
  const daysInPreviousMonth = getDaysInMonth(
    currentDate.getMonth() - 1,
    currentDate.getFullYear()
  )

  // Get the first and last days of the current month
  const startDayOfMonth = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth(),
    1
  ).getDay()
  const endDayOfMonth = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth(),
    daysInCurrentMonth
  ).getDay()

  // Generate the calendar days including previous and next month days
  const generateCalendarDays = () => {
    let daysArray = []

    // Add days from the previous month if the month doesn't start on Sunday
    if (startDayOfMonth > 0) {
      for (let i = startDayOfMonth - 1; i >= 0; i--) {
        daysArray.push({
          day: daysInPreviousMonth - i,
          currentMonth: false, // mark as previous month
        })
      }
    }

    // Add actual days of the current month
    for (let day = 1; day <= daysInCurrentMonth; day++) {
      daysArray.push({
        day,
        currentMonth: true,
      })
    }

    // Add days from the next month to complete the week (if necessary)
    if (endDayOfMonth < 6) {
      for (let i = 1; i <= 6 - endDayOfMonth; i++) {
        daysArray.push({
          day: i,
          currentMonth: false, // mark as next month
        })
      }
    }

    return daysArray
  }

  const nextMonth = () => {
    setDirection('next')
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() + 1)
    )
  }

  const prevMonth = () => {
    setDirection('prev')
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() - 1)
    )
  }

  const calendarDays = generateCalendarDays()

  return (
    <div className='center size-full flex-col'>
      <div className='max-w-xl w-full'>
        {/* Header with month and year */}
        <div className='flex items-center gap-10 mb-10'>
          <div className='flex items-center gap-2'>
            <motion.button
              whileTap={{
                scale: 0.9,
              }}
              onClick={prevMonth}
              className='size-8 rounded-full center bg-muted'
            >
              <span className='sr-only'>Prev</span>
              <ChevronLeft className='size-5' />
            </motion.button>
            <motion.button
              whileTap={{
                scale: 0.9,
              }}
              onClick={nextMonth}
              className='size-8 rounded-full bg-muted center'
            >
              <span className='sr-only'>Next</span>
              <ChevronRight className='size-5' />
            </motion.button>
          </div>
          <div className='relative w-40 h-10 text-center'>
            <AnimatePresence mode='wait'>
              <motion.h2
                key={currentDate.toISOString()}
                className='text-xl font-bold absolute inset-0 flex items-center w-full'
                initial={{y: direction === 'next' ? -10 : 10, opacity: 0}}
                animate={{y: 0, opacity: 1}}
                exit={{y: direction === 'next' ? 10 : -10, opacity: 0}}
                transition={{duration: 0.2}}
              >
                {currentDate.toLocaleString('default', {month: 'long'})}{' '}
                {currentDate.getFullYear()}
              </motion.h2>
            </AnimatePresence>
          </div>
        </div>

        {/* Days of the week */}
        <div className='grid grid-cols-7 gap-2 mb-3 text-center font-bold '>
          {daysOfWeek.map((day) => (
            <motion.div
              layout
              key={day}
              className='bg-muted text-muted-foreground text-sm py-1 rounded-full uper'
            >
              {day}
            </motion.div>
          ))}
        </div>

        {/* Calendar days with animations */}
        <div className='relative h-[460px]'>
          <AnimatePresence mode='wait'>
            <motion.div
              key={currentDate.toISOString()} // key for AnimatePresence
              className='grid grid-cols-7 gap-2 text-center absolute inset-0 w-full'
              initial={{x: direction === 'next' ? 50 : -50, opacity: 0}}
              animate={{x: 0, opacity: 1}}
              exit={{x: direction === 'next' ? -50 : 50, opacity: 0}}
              transition={{duration: 0.1}}
            >
              {calendarDays.map((date, index) => (
                <motion.div
                  key={index}
                  className={`p-2 rounded-lg center cursor-pointer ${
                    date.currentMonth &&
                    date.day === new Date().getDate() &&
                    currentDate.getMonth() === new Date().getMonth() &&
                    currentDate.getFullYear() === new Date().getFullYear()
                      ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                      : date.currentMonth
                        ? 'bg-muted/90 hover:bg-muted/65'
                        : 'bg-neutral-300 dark:bg-neutral-900 text-gray-400 dark:text-gray-500'
                  }`}
                  initial={{opacity: 0}}
                  animate={{opacity: 1}}
                  transition={{duration: 0.1}}
                >
                  {date.day}
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}

export default Calendar
