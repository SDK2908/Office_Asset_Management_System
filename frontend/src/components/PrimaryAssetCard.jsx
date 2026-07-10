const PrimaryAssetCard = ({
  primaryAsset,
}) => {
  return (
    <div className="bg-gradient-to-br from-black to-gray-800 text-white shadow-xl rounded-3xl p-8 mb-6 overflow-hidden relative">
      
      {!primaryAsset ? (
        <p>No assigned assets</p>
      ) : (
        <>
          <p className="text-gray-300 text-sm uppercase tracking-wider">
            Primary Device
          </p>

          <h1 className="text-5xl font-bold mt-4">
            {primaryAsset.asset?.assetTag}
          </h1>

          <p className="mt-4 text-2xl font-semibold text-gray-200">
            {primaryAsset.asset?.assetName}
          </p>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
            
            {/* CATEGORY */}
            <div className="bg-white/10 backdrop-blur-lg p-5 rounded-2xl border border-white/10">
              
              <p className="text-sm text-gray-300">
                Category
              </p>

              <h3 className="font-bold text-xl mt-2">
                {primaryAsset.asset?.category}
              </h3>
            </div>

            {/* STATUS */}
            <div className="bg-green-500/20 p-5 rounded-2xl border border-green-400/20">
              
              <p className="text-sm text-green-200">
                Status
              </p>

              <h3 className="font-bold text-xl mt-2 text-green-300">
                {primaryAsset.status}
              </h3>
            </div>

            {/* DATE */}
            <div className="bg-white/10 backdrop-blur-lg p-5 rounded-2xl border border-white/10">
              
              <p className="text-sm text-gray-300">
                Allocated Till
              </p>

              <h3 className="font-bold text-xl mt-2">
                {new Date(
                  primaryAsset.returnDeadline
                ).toLocaleDateString()}
              </h3>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default PrimaryAssetCard;