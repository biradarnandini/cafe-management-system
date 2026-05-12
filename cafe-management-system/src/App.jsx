export default function CafeManagementSystem() {
  const menuItems = [
    { name: 'Cappuccino', price: '₹120', category: 'Coffee' },
    { name: 'Cold Coffee', price: '₹150', category: 'Beverage' },
    { name: 'Veg Burger', price: '₹180', category: 'Snacks' },
    { name: 'French Fries', price: '₹100', category: 'Sides' },
    { name: 'Chocolate Cake', price: '₹200', category: 'Dessert' },
    { name: 'Pasta Alfredo', price: '₹250', category: 'Main Course' },
  ];

  const orders = [
    { table: 'Table 1', item: 'Cappuccino', status: 'Preparing' },
    { table: 'Table 2', item: 'Veg Burger', status: 'Delivered' },
    { table: 'Table 3', item: 'Pasta Alfredo', status: 'Pending' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-100 via-white to-yellow-100 p-6">

      <header className="flex flex-col md:flex-row items-center justify-between bg-white shadow-xl rounded-3xl p-6 mb-8">
        <div>
          <h1 className="text-4xl font-bold text-orange-600">
            Cafe Management System
          </h1>

          <p className="text-gray-500 mt-2">
            Modern Frontend UI for Web Developer Portfolio
          </p>
        </div>

        <div className="flex gap-4 mt-4 md:mt-0">
          <button className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2 rounded-xl shadow-lg transition">
            Add Order
          </button>

          <button className="bg-gray-800 hover:bg-black text-white px-5 py-2 rounded-xl shadow-lg transition">
            Generate Bill
          </button>
        </div>
      </header>

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">

        <div className="bg-white p-6 rounded-3xl shadow-lg">
          <h2 className="text-gray-500 text-lg">Total Orders</h2>
          <p className="text-3xl font-bold text-orange-500 mt-2">128</p>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-lg">
          <h2 className="text-gray-500 text-lg">Revenue</h2>
          <p className="text-3xl font-bold text-green-600 mt-2">₹25,600</p>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-lg">
          <h2 className="text-gray-500 text-lg">Customers</h2>
          <p className="text-3xl font-bold text-blue-500 mt-2">85</p>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-lg">
          <h2 className="text-gray-500 text-lg">Available Tables</h2>
          <p className="text-3xl font-bold text-purple-500 mt-2">12</p>
        </div>

      </section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

        <div className="bg-white rounded-3xl shadow-xl p-6">

          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-orange-600">
              Menu Items
            </h2>

            <input
              type="text"
              placeholder="Search item..."
              className="border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
            />
          </div>

          <div className="space-y-4">

            {menuItems.map((item, index) => (

              <div
                key={index}
                className="flex items-center justify-between bg-orange-50 hover:bg-orange-100 transition p-4 rounded-2xl"
              >

                <div>
                  <h3 className="font-semibold text-lg">{item.name}</h3>
                  <p className="text-gray-500">{item.category}</p>
                </div>

                <div className="flex items-center gap-4">
                  <span className="font-bold text-orange-600">
                    {item.price}
                  </span>

                  <button className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-xl transition">
                    Add
                  </button>
                </div>

              </div>

            ))}

          </div>
        </div>

        <div className="bg-white rounded-3xl shadow-xl p-6">

          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-orange-600">
              Recent Orders
            </h2>

            <button className="bg-orange-500 text-white px-4 py-2 rounded-xl hover:bg-orange-600 transition">
              View All
            </button>
          </div>

          <div className="overflow-x-auto">

            <table className="w-full text-left border-collapse">

              <thead>
                <tr className="bg-orange-100 text-gray-700">
                  <th className="p-4 rounded-l-xl">Table</th>
                  <th className="p-4">Item</th>
                  <th className="p-4 rounded-r-xl">Status</th>
                </tr>
              </thead>

              <tbody>

                {orders.map((order, index) => (

                  <tr
                    key={index}
                    className="border-b border-gray-100 hover:bg-orange-50 transition"
                  >

                    <td className="p-4 font-medium">{order.table}</td>

                    <td className="p-4">{order.item}</td>

                    <td className="p-4">

                      <span
                        className={`px-4 py-1 rounded-full text-sm font-semibold ${
                          order.status === 'Delivered'
                            ? 'bg-green-100 text-green-700'
                            : order.status === 'Preparing'
                            ? 'bg-yellow-100 text-yellow-700'
                            : 'bg-red-100 text-red-700'
                        }`}
                      >
                        {order.status}
                      </span>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>
        </div>

      </div>

      <footer className="mt-10 text-center text-gray-500 text-sm">
        Designed with React + Tailwind CSS
      </footer>

    </div>
  );
}