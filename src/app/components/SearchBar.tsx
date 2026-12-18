import { Image, TextInput, View } from "react-native";
import { icons } from "../../../constants/icons";

interface Props {
  onPress?: () => void;
  placeholder: string;
  value?: string;
  onChangeText?: (text: string) => void;
}

const SearchBar = ({ onPress, placeholder, value, onChangeText }: Props) => {
  return (
    <View className="flex-row items-center bg-dark-200 rounded-full px-5 py-2 ">
      <Image
        source={icons.search}
        className="size-5"
        resizeMode="contain"
        tintColor="#A8B5DB"
      />
      <TextInput
        onPress={onPress}
        placeholder={placeholder}
        onChangeText={onChangeText}
        value={value}
        placeholderTextColor="#a8b5db"
        className="flex-1 ml-2 text-white"
      />
    </View>
  );
};

export default SearchBar;
