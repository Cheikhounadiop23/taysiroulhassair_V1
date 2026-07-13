import InscriptionForm from '../../components/InscriptionForm';

export default function InscriptionPage() {
  return (
    <div className="min-h-screen w-full bg-[#060c08] pt-48 pb-20 px-4 relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#c8a94b]/[0.03] blur-[100px] rounded-full pointer-events-none"></div>
      
      <div className="max-w-4xl mx-auto relative z-10 mt-12">
        <InscriptionForm />
      </div>
    </div>
  );
}
