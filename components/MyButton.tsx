import { Pressable, StyleSheet, Text } from 'react-native';
interface IProps{
    label: string,
    position?: string,
    //metods
    onPress?: () => void,
    onLongPress?: ()=> void
}
export default function MyButton({label, onPress, onLongPress, position='right'}: IProps) {
  return (
    <Pressable
      style={[
        styles.floattingButton,
        (position === 'rigth' ? styles.positionButtonLeft : styles.positionButtonLeft)
    ]}
      onPress={onPress}
      onLongPress={onLongPress}
    >
      <Text style={styles.textBtn}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  floattingButton: {
    position: 'absolute',
    bottom: 30,
    backgroundColor: '#e05a12',
    padding: 20,
    borderRadius: 50,
    shadowColor: '#b5be13ff',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    elevation: 3,
    shadowRadius: 4,
  },
  textBtn: {
    color: '#fff',
    fontSize: 25,
  },
   positionButtonRigth: {
    right: 20,
  },
  positionButtonLeft: {
    left: 20,
  }
})