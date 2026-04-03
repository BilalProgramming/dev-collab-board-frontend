

const InputField = ({ label, name, value, type, onChange }) => {
  return (
        <div className="flex flex-col space-y-1">
            <label htmlFor={name} className="text-sm font-medium text-gray-700">{label}</label>
            <input
                
                type={type}
                id={name}
                name={name}
                value={value}
                onChange={onChange}
                className="border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
        </div>
    )
}

export default InputField