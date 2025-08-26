/**
 * Прокручивает элемент чата вниз.
 * @param {HTMLElement | null} chatListElement - Элемент списка чата.
 */
export function scrollChatListToBottom(chatListElement) {
  if (chatListElement) {
    chatListElement.$el.scrollTo({
      top: chatListElement.$el.scrollHeight,
      behavior: 'smooth',
    })
  }
}
