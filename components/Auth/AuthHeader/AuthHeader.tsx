type AuthHeader = {
  title: string
  text?: string
}

function AuthHeader({title, text} :AuthHeader) {
  return (
    <div className="mt-5">
      <h1 className="text-2xl mb-4">
        {title}
      </h1>

      <p className="text-sm mb-4">
        {text}
      </p>
    </div>
  )
}

export default AuthHeader;