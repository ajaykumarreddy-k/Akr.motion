import {SevenAssetFrame,type SevenAssetFrameProps} from '../seven-asset-frame/SevenAssetFrame';
export type KiboriAssetsVariant="asanoha"|"seigaiha"|"through-tenon"|"yakisugi"|"oire-nomi"|"dogu-maki"|"urushi"|"hake"|"tansu"|"kanna";
export type KiboriAssetsProps=Omit<SevenAssetFrameProps,'family'|'variant'>&{variant?:KiboriAssetsVariant};
export function KiboriAssets({variant='asanoha',...props}:KiboriAssetsProps){return <SevenAssetFrame {...props} family="kibori" variant={variant}/>;}
