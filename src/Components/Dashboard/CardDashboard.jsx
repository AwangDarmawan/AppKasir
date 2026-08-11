import { useNavigate } from "react-router-dom";

export default function CardDashboard({ data = [] }) {
  const navigate = useNavigate();

  return (
    <div
      className="
        grid
        grid-cols-1
        sm:grid-cols-2
        xl:grid-cols-4
        gap-5
      "
    >
      {data.map((item) => (
        <div
          key={item.key}
          onClick={() => navigate(item.path)}
          className="
            bg-white
            rounded-2xl
            shadow-md
            hover:shadow-xl
            hover:-translate-y-1
            duration-300
            p-6
            cursor-pointer
          "
        >
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-gray-500 font-medium">
                {item.title}
              </p>

              <h2 className="mt-3 text-4xl font-bold text-gray-800">
                {item.total}
              </h2>
            </div>

            <div
              className={`
                w-16
                h-16
                rounded-2xl
                flex
                items-center
                justify-center
                text-white
                ${item.color}
              `}
            >
              {item.icon}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}