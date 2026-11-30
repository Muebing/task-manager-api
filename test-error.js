try {
    console.log("Proses dimulai");

    throw new Error("Simulasi error");

    console.log("Proses selesai");

} catch (err) {
    console.log("Error ditangkap:", err.message);
}