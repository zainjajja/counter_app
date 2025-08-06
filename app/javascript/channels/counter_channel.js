import consumer from "./consumer"

const channel = consumer.subscriptions.create("CounterChannel", {
  received(data) {
    document.getElementById("counter").innerText = data.count
  }
})

document.addEventListener("DOMContentLoaded", () => {
  const button = document.getElementById("increment-btn")
  button.addEventListener("click", () => {
    channel.perform("increment")
  })
})
