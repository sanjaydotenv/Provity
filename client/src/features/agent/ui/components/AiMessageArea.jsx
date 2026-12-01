import AiHelloMsg from "./AiHelloMsg";

const AiMessageArea = () => {
  return (
    <div className="flex-1 flex flex-col items-center justify-center py-12 overflow-y-auto no-scrollbar">
      <AiHelloMsg />

      <div className="bg-red-500">

      </div>
    </div>
  );
};

export default AiMessageArea;
