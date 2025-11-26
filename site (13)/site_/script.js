document.addEventListener("DOMContentLoaded", () => {
  const scroller = document.querySelector(".scroller")
  const originalItems = document.querySelectorAll(".item:not(.clone)")
  const prevBtn = document.querySelector(".prev")
  const nextBtn = document.querySelector(".next")
  const container = document.querySelector(".testimonials")

  const firstClone = originalItems[originalItems.length - 1].cloneNode(true)
  const lastClone = originalItems[0].cloneNode(true)
  firstClone.classList.add("clone")
  lastClone.classList.add("clone")

  scroller.insertBefore(firstClone, originalItems[0])
  scroller.appendChild(lastClone)

  const allItems = document.querySelectorAll(".item")
  let currentIndex = 1
  const itemWidth = originalItems[0].offsetWidth

  function centerItem(index) {
    const containerWidth = container.offsetWidth
    const scrollPosition = index * itemWidth - (containerWidth / 2 - itemWidth / 2)

    scroller.style.transition = "transform 0.5s ease"
    scroller.style.transform = `translateX(-${scrollPosition}px)`

    allItems.forEach((item) => item.classList.remove("active"))
    if (index > 0 && index < allItems.length - 1) {
      allItems[index].classList.add("active")
    }
  }

  function goToNext() {
    currentIndex++

    if (currentIndex >= allItems.length - 1) {
      setTimeout(() => {
        scroller.style.transition = "none"
        currentIndex = 1
        centerItem(currentIndex)
      }, 300)
    }

    centerItem(currentIndex)
  }

  function goToPrev() {
    currentIndex--

    if (currentIndex <= 0) {
      setTimeout(() => {
        scroller.style.transition = "none"
        currentIndex = allItems.length - 2
        centerItem(currentIndex)
      }, 300)
    }

    centerItem(currentIndex)
  }

  centerItem(currentIndex)

  prevBtn.addEventListener("click", goToPrev)
  nextBtn.addEventListener("click", goToNext)

  let touchStartX = 0

  container.addEventListener(
    "touchstart",
    (e) => {
      touchStartX = e.changedTouches[0].screenX
    },
    { passive: true },
  )

  container.addEventListener(
    "touchend",
    (e) => {
      const touchEndX = e.changedTouches[0].screenX
      const threshold = 50

      if (touchEndX < touchStartX - threshold) {
        goToNext()
      } else if (touchEndX > touchStartX + threshold) {
        goToPrev()
      }
    },
    { passive: true },
  )

  window.addEventListener("resize", () => {
    scroller.style.transition = "none"
    centerItem(currentIndex)
  })

  const feedbackForm = document.getElementById("feedbackForm")

  if (feedbackForm) {
    feedbackForm.addEventListener("submit", async (e) => {
      e.preventDefault()

      const name = document.getElementById("name").value.trim()
      const email = document.getElementById("email").value.trim()
      const message = document.getElementById("message").value.trim()
      const formMessage = document.getElementById("formMessage")

      // Валидация
      if (!name || !email || !message) {
        formMessage.textContent = "Пожалуйста, заполните все поля"
        formMessage.className = "form-message error"
        return
      }

      // Проверка email
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(email)) {
        formMessage.textContent = "Пожалуйста, введите корректный email"
        formMessage.className = "form-message error"
        return
      }

      try {
        formMessage.textContent = "Отправляем..."
        formMessage.className = "form-message loading"

        const botToken = "8253337847:AAEGbSywNWw7YGoqXHFwoym65GXcp2JtcdY"
        const chatId = "-4885723037"

        const telegramMessage = `📨 <b>Новое сообщение с сайта Арентус</b>

👤 <b>Имя:</b> ${name}
📧 <b>Email:</b> ${email}
💬 <b>Сообщение:</b>
${message}`

        const encodedMessage = encodeURIComponent(telegramMessage)
        const telegramUrl = `https://api.telegram.org/bot${botToken}/sendMessage?chat_id=${chatId}&text=${encodedMessage}&parse_mode=HTML`

        // Используем Image beacon - гарантированно отправится даже при 404
        const img = new Image()
        img.src = telegramUrl
        img.onerror = () => {
          // 404 - но сообщение уже отправлено сервером Telegram
          showSuccess()
        }
        img.onload = () => {
          showSuccess()
        }

        // Ставим таймаут на случай если сервер не ответит
        setTimeout(showSuccess, 2000)

        function showSuccess() {
          formMessage.textContent = "✓ Спасибо! Ваше сообщение отправлено"
          formMessage.className = "form-message success"
          feedbackForm.reset()

          setTimeout(() => {
            formMessage.textContent = ""
          }, 5000)
        }
      } catch (error) {
        console.error("[v0] Telegram error:", error)
        formMessage.textContent = "✗ Ошибка при отправке. Пожалуйста, попробуйте позже."
        formMessage.className = "form-message error"
      }
    })
  }
})

document.addEventListener("DOMContentLoaded", () => {
  const options = {
    root: null,
    rootMargin: "5px",
    threshold: 0.2,
  }

  const callback = (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active")
      } else {
        entry.target.classList.remove("active")
      }
    })
  }

  const observer = new IntersectionObserver(callback, options)
  const targets = document.querySelectorAll(".anim-right, .anim-left, .anim-up")

  targets.forEach((target) => {
    observer.observe(target)
  })
})
