import { useEffect, useState } from 'react'

function computeCountdown(targetTimestamp) {
  const diff = targetTimestamp - Date.now()

  if (diff <= 0) {
    // Within 3 hours after Muhurtham, treat ceremony as in progress / imminent; beyond that, blessed
    const status = diff > -3 * 60 * 60 * 1000 ? 'imminent' : 'passed'
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      status,
    }
  }

  const totalSeconds = Math.floor(diff / 1000)
  const days = Math.floor(totalSeconds / 86400)
  const hours = Math.floor((totalSeconds % 86400) / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60

  return {
    days,
    hours,
    minutes,
    seconds,
    status: 'upcoming',
  }
}

export function useCountdown(isoTarget) {
  const targetTimestamp = Date.parse(isoTarget)
  const [timeLeft, setTimeLeft] = useState(() => computeCountdown(targetTimestamp))

  useEffect(() => {
    if (Number.isNaN(targetTimestamp)) {
      return undefined
    }

    const timer = window.setInterval(() => {
      setTimeLeft(computeCountdown(targetTimestamp))
    }, 1000)

    return () => window.clearInterval(timer)
  }, [targetTimestamp])

  return timeLeft
}
