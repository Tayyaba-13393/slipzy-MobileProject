import { FontAwesome } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Alert, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import PillButton from "../../components/PillButton";
import ReceiptDropzone from "../../components/ReceiptDropzone";

export default function AddReceipt() {
    const router = useRouter();
    const [imageUri, setImageUri] = useState(null);

    const takePhoto = async () => {
        const permission = await ImagePicker.requestCameraPermissionsAsync();

        if (!permission.granted) {
            Alert.alert("Permission required", "Camera permission is needed.");
            return;
        }

        const result = await ImagePicker.launchCameraAsync({
            mediaTypes: ["images"],
            allowsEditing: true,
            quality: 0.8,
        });

        if (!result.canceled) setImageUri(result.assets[0].uri);
    };

    const choosePhoto = async () => {
        const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

        if (!permission.granted) {
            Alert.alert("Permission required", "Gallery permission is needed.");
            return;
        }

        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ["images"],
            allowsEditing: true,
            quality: 0.8,
        });

        if (!result.canceled) setImageUri(result.assets[0].uri);
    };

    //   const openReview = () => {
    //     router.push({
    //       pathname: "/review-receipt",
    //       params: imageUri ? { imageUri } : {},
    //     });
    //   };
    // For Read Receipt (photo selected)
    const openScanReview = () => {
        router.push({
            pathname: "/review-receipt",
            params: {
                mode: "scan",
                imageUri: imageUri,
            },
        });
    };

    // For Enter by hand
    const openManualReview = () => {
        router.push({
            pathname: "/review-receipt",
            params: {
                mode: "manual",
            },
        });
    };
    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
                    <FontAwesome name="arrow-left" size={17} color="#141414" />
                </TouchableOpacity>
                <Text style={styles.heading}>Add Receipt</Text>
                <View style={styles.headerSpace} />
            </View>

            <View style={styles.dropzone}>
                <ReceiptDropzone imageUri={imageUri} />
            </View>

            <View style={styles.buttons}>
                <PillButton title="Take Photo" icon="camera" onPress={takePhoto} />
                <PillButton
                    title="Choose from Gallery"
                    icon="image"
                    variant="lightBlue"
                    onPress={choosePhoto}
                />
                {/* <PillButton
          title="Read Receipt"
          icon="file-text-o"
          variant="dark"
          disabled={!imageUri}
          onPress={openReview}
        /> */}
                <PillButton
                    title="Read Receipt"
                    icon="file-text-o"
                    variant="dark"
                    disabled={!imageUri}
                    onPress={openScanReview}
                />
            </View>

            <View style={styles.manualSection}>
                <View style={styles.divider}>
                    <View style={styles.line} />
                    <Text style={styles.orText}>OR</Text>
                    <View style={styles.line} />
                </View>

                <Text style={styles.helperText}>
                    Receipt blurry or prefer typing?
                </Text>

                {/* <PillButton
          title="Enter by hand"
          icon="pencil-square-o"
          variant="outline"
          onPress={openReview}
        /> */}
                <PillButton
                    title="Enter by hand"
                    icon="pencil-square-o"
                    variant="outline"
                    onPress={openManualReview}
                />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F8F9FA",
        paddingHorizontal: 20,
        paddingTop: 16,
    },
    header: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: 28,
    },
    backButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: "#FFFFFF",
        borderWidth: 1,
        borderColor: "#E0E4E8",
        alignItems: "center",
        justifyContent: "center",
    },
    heading: {
        fontSize: 19,
        fontWeight: "600",
        color: "#141414",
    },
    headerSpace: {
        width: 40,
    },
    dropzone: {
        marginBottom: 22,
    },
    buttons: {
        gap: 12,
    },
    manualSection: {
        marginTop: 28,
    },
    divider: {
        flexDirection: "row",
        alignItems: "center",
        gap: 12,
        marginBottom: 16,
    },
    line: {
        flex: 1,
        height: 1,
        backgroundColor: "#DCE1E5",
    },
    orText: {
        fontSize: 12,
        color: "#8A929A",
    },
    helperText: {
        fontSize: 14,
        color: "#525860",
        textAlign: "center",
        marginBottom: 16,
    },
});
