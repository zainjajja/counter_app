class CounterChannel < ApplicationCable::Channel
  def subscribed
    stream_from "counter"
  end

  def increment
    @@count ||= 0
    @@count += 1
    ActionCable.server.broadcast("counter", { count: @@count })
  end
end
