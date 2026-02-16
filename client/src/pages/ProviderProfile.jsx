import { useParams } from 'react-router-dom';

const ProviderProfile = () => {
  const { id } = useParams();

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-4">Provider Profile {id}</h1>
      <p>Details about the provider will appear here.</p>
    </div>
  );
};

export default ProviderProfile;