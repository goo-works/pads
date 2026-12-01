export function validateEmail(email: string) {

  const regex = /^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/

  if(!email.trim()) {
    return "メールアドレスを入力してください。"
  }
  if(!regex.test(email)) {
    return "これは有効なメールアドレスではありません。"
  }

  return true
}

export function validatePassword(password: string) {
  if(!password.trim()) {
    return "パスワードを入力してください。"
  }
  if(password.length < 8) {
    return "パスワードは8文字以上必要です。"
  }
  return true
}

export function validateRePassword(value: string, password: string) {
  if(value !== password) {
    return "確認用パスワートが一致していません。"
  }
  return true
}

export function validateUserName(value: string) {
  const regex = /^[a-zA-Z0-9\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FAF]+$/;
  if (!regex.test(value)) {
    return "使用できない特殊文字が含まれています。";
  }
  return true

}