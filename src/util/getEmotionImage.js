import family from './../assets/family.png'
import couple from './../assets/couple.png'
import BF from './../assets/BF.png'
import friend from './../assets/friend.png'
import other from './../assets/other.png'

export const getEmotionImage=(emotionId)=>{
    switch(emotionId){
        case 1 :return family;
        case 2 :return couple;
        case 3 :return BF;
        case 4 :return friend;
        case 5 :return other;
        default:return null
    }
}