import { Clock, Folder, Layers, Users } from 'lucide-react';

const features = [
  {
    icon: <Clock className="w-6 h-6 text-white" />,
    title: 'Save Time',
    description:
      'Quickly find and reuse the code snippets you need, reducing development time and increasing productivity.',
  },
  {
    icon: <Folder className="w-6 h-6 text-white" />,
    title: 'Stay Organized',
    description:
      'Keep your code snippets neatly organized and easily accessible, so you can focus on writing great code.',
  },
  {
    icon: <Layers className="w-6 h-6 text-white" />,
    title: 'Personalized Experience',
    description:
      'Empowers users with personalized workspaces and repositories tailored to their individual preferences and workflow.',
  },
  {
    icon: <Users className="w-6 h-6 text-white" />,
    title: 'Effortless Collaboration',
    description:
      'Share and collaborate on code snippets with your team, ensuring everyone has access to the resources they need.',
  },
];

export default function Offers() {
  return (
    <div className="bg-black text-white py-16 px-4">
      <h2 className="text-4xl font-bold text-center mb-16">CodeSnip Offers</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl mx-auto border-t border-l border-gray-700">
        {features.map((feature, index) => (
          <div
            key={index}
            className="flex items-start space-x-4 border-r border-b border-gray-700 p-6"
          >
            <div className="bg-blue-600 p-3 rounded-md shadow-md">{feature.icon}</div>
            <div>
              <h3 className="text-lg font-semibold mb-1">{feature.title}</h3>
              <p className="text-sm text-gray-300">{feature.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
