# Teoria

Os PDFs canônicos ficam nesta pasta, na ordem de leitura. Cada arquivo é o mesmo documento que estava na raiz do repositório, com o nome original indicado abaixo.

O atlas publicado lê as cópias de `atlas/archive/`, porque o site só serve a pasta `atlas/`. O conteúdo é o mesmo.

| Ordem | Arquivo | Título original | Cópia do atlas |
| --- | --- | --- | --- |
| 1 | `01-teoria-seres-quanticos-projetados.pdf` | Teoria dos Seres Quânticos Projetados.pdf | `atlas/archive/teoria-tsqp.pdf` |
| 2 | `02-p1-consciencia-de-fase.pdf` | P1_Quantum_Phase_Consciousness_as_a_Causal_Variable_in_Reality_Projection.pdf | `atlas/archive/p1.pdf` |
| 3 | `03-p2-matriz-quantica-consciente.pdf` | P2 - Ontological Structure and Mathematical Formalization of the Quantum Conscious Matrix (MQC) Foundations and Scientific Implications.pdf | `atlas/archive/p2.pdf` |
| 4 | `04-p3-holografia.pdf` | P3 - Holographic Formalism and Conscious Informational Dynamics Integration with AdSCFT Duality and Experimental Predictions.pdf | `atlas/archive/p3.pdf` |
| 5 | `05-p4-cosmologia.pdf` | P4 - Advanced Cosmological and Quantum Informational Applications.pdf | `atlas/archive/p4.pdf` |
| 6 | `06-p5-seres-quanticos-projetados.pdf` | P5 - Projected Quantum Beings Theory (TSQP) - Final Unification and Definitive Consolidation of Informational Structures.pdf | `atlas/archive/p5.pdf` |
| 7 | `07-cdr.pdf` | Core Distinguishability Relativity (CDR).pdf | `atlas/archive/cdr.pdf` |
| 8 | `08-validacao-cruzada.pdf` | CROSS-DOMAIN EMPIRICAL VALIDATION OF CORE DISTINGUISHABILITY RELATIVITY (CDR).pdf | `atlas/archive/validacao-cruzada.pdf` |
| 9 | `09-eeg-qrng.pdf` | Conditional EEG–QRNG Protocol Validation Of Core Distinguishability Relativity (CDR).pdf | `atlas/archive/eeg-qrng.pdf` |
| 10 | `10-podiua.pdf` | PODIUA - A Theory of Information as Ontological Ground - v1.1.pdf | `atlas/archive/podiua.pdf` |

Para consultar o texto de um PDF:

```bash
python3 -c "from pypdf import PdfReader; print('\n'.join(page.extract_text() or '' for page in PdfReader('teoria/07-cdr.pdf').pages))"
```
