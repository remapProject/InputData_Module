<script>
import { ref, watch } from 'vue';

export default {
    props: {
        onFileSelect: {
            type: Function,
            required: true,
        },
        initialFile: {
            type: File,
            default: null,
        },
        maxFileSize: {
            type: Number,
            default: 5,
        },
        disabled: {
            type: Boolean,
            default: false,
        },
    },
    setup(props) {
        const selectedFile = ref(null);
        const fileInput = ref(null);
        const isDisabled = ref(props.disabled);

        watch(() => props.initialFile, (newFile) => {
            if (newFile) {
                selectedFile.value = newFile;
                props.onFileSelect(newFile);
            }
        });

        watch(() => props.disabled, (newDisabled) => {
            isDisabled.value = newDisabled;
        });

        const isValidFile = (file) => {
            const validExtensions = new Set(['application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'application/vnd.ms-excel']);
            const isSizeValid = props.maxFileSize ? file.size <= (props.maxFileSize * 1024 * 1024) : true;
            return validExtensions.has(file.type) && isSizeValid;
        };

        const handleFileChange = (event) => {
            const file = event.target.files?.[0] || null;
            selectedFile.value = file;
            if (file && isValidFile(file)) {
                props.onFileSelect(file);
            } else {
                props.onFileSelect(null);
            }
            event.target.value = '';
        };

        const removeFile = () => {
            selectedFile.value = null;
            if (fileInput.value) {
                fileInput.value.value = '';
            }
            props.onFileSelect(null);
        };

        const triggerFileInput = () => {
            if (fileInput.value && !isDisabled.value) {
                fileInput.value.click();
            }
        };

        return {
            selectedFile,
            fileInput,
            isValidFile,
            handleFileChange,
            removeFile,
            triggerFileInput,
            isDisabled,
        };
    },
};
</script>
<template>
    <div class="uploader-container" :class="{ 'is-disabled': isDisabled }">
        <div :class="['uploader', selectedFile && !isValidFile(selectedFile) ? 'invalid' : 'valid']"
            @click="triggerFileInput">
            <template v-if="selectedFile">
                <v-icon icon="mdi-file-excel" size="x-large" color="#D76B42" class="mb-3"></v-icon>
                <p class="file-info">{{ selectedFile.name }}</p>
                <button type="button" @click.stop="removeFile" class="remove-button" :disabled="isDisabled">
                    <v-icon icon="mdi-close" size="small"></v-icon>
                </button>
                <p v-if="!isValidFile(selectedFile)" class="error-message">
                    Invalid file. Please select a CSV or Excel file.
                </p>
            </template>
            <template v-else>
                <v-icon icon="mdi-cloud-upload" size="x-large" color="#D76B42" class="mb-3"></v-icon>
                <p class="upload-instruction">
                    <span class="font-semibold">Click to upload</span>
                </p>
                <p class="file-size-info">CSV or Excel file (max. {{ maxFileSize }}MB)</p>
            </template>
        </div>
        <input ref="fileInput" type="file" class="hidden" accept=".xlsx,.xls" @change="handleFileChange" :disabled="isDisabled" />
    </div>
</template>


<style scoped>
.uploader-container {
    width: 100%;
}

.uploader {
    position: relative;
    height: 10rem;
    width: 100%;
    cursor: pointer;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    border: 2px dashed;
    border-radius: 0.5rem;
}

.uploader.valid {
    border-color: #d1d5db;
}

.uploader.invalid {
    border-color: #f87171;
}

.file-info {
    margin-bottom: 0.5rem;
    font-size: 0.875rem;
    color: #6b7280;
}

.remove-button {
    position: absolute;
    right: 0.5rem;
    top: 0.5rem;
    color: #6b7280;
}

.remove-button:hover {
    color: #374151;
}

.font-semibold {
    font-weight: 600;
}

.error-message {
    font-size: 0.875rem;
    color: #f87171;
}

.upload-instruction {
    margin-bottom: 0.5rem;
    font-size: 0.875rem;
    color: #6b7280;
}

.file-size-info {
    font-size: 0.75rem;
    color: #6b7280;
}

.hidden {
    visibility: hidden;
    position: absolute;
}

.is-disabled {
    opacity: 0.5;
    pointer-events: none;
}

.is-disabled .uploader {
    cursor: not-allowed;
}
</style>