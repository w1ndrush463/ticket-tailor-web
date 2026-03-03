import { Plus, Trash2 } from 'lucide-react';

const emptyTicketType = () => ({
  name: '',
  price: '',
  quantity: '',
  description: '',
});

export default function TicketTypeFields({ ticketTypes, onChange }) {
  const update = (index, field, value) => {
    const updated = ticketTypes.map((tt, i) =>
      i === index ? { ...tt, [field]: value } : tt
    );
    onChange(updated);
  };

  const add = () => {
    onChange([...ticketTypes, emptyTicketType()]);
  };

  const remove = (index) => {
    onChange(ticketTypes.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-4">
      {ticketTypes.map((ticket, index) => (
        <div
          key={index}
          className="border border-gray-200 rounded-lg p-4 bg-white space-y-3"
        >
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-medium text-gray-700">
              Ticket Type {index + 1}
            </h4>
            {ticketTypes.length > 1 && (
              <button
                type="button"
                onClick={() => remove(index)}
                className="text-red-500 hover:text-red-700 p-1 rounded hover:bg-red-50 transition-colors"
                title="Remove ticket type"
              >
                <Trash2 size={16} />
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">
                Name
              </label>
              <input
                type="text"
                value={ticket.name}
                onChange={(e) => update(index, 'name', e.target.value)}
                placeholder="e.g. General Admission"
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-primary-500 focus:ring-1 focus:ring-primary-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">
                Price
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-gray-500">
                  £
                </span>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={ticket.price}
                  onChange={(e) => update(index, 'price', e.target.value)}
                  placeholder="0.00"
                  className="w-full rounded-md border border-gray-300 pl-7 pr-3 py-2 text-sm focus:border-primary-500 focus:ring-1 focus:ring-primary-500 focus:outline-none"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">
                Quantity
              </label>
              <input
                type="number"
                min="0"
                value={ticket.quantity}
                onChange={(e) => update(index, 'quantity', e.target.value)}
                placeholder="100"
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-primary-500 focus:ring-1 focus:ring-primary-500 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">
              Description
              <span className="text-gray-400 ml-1">(optional)</span>
            </label>
            <input
              type="text"
              value={ticket.description}
              onChange={(e) => update(index, 'description', e.target.value)}
              placeholder="Brief description of this ticket type"
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-primary-500 focus:ring-1 focus:ring-primary-500 focus:outline-none"
            />
          </div>
        </div>
      ))}

      <button
        type="button"
        onClick={add}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-primary-600 hover:text-primary-700 px-3 py-2 rounded-md hover:bg-primary-50 transition-colors"
      >
        <Plus size={16} />
        Add Ticket Type
      </button>
    </div>
  );
}
