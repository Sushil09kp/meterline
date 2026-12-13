[1mdiff --git a/shared/models.ts b/shared/models.ts[m
[1mindex d838c27..4c645dc 100644[m
[1m--- a/shared/models.ts[m
[1m+++ b/shared/models.ts[m
[36m@@ -120,38 +120,38 @@[m [mexport const MODELS: ListedModel[] = [[m
     batchDiscount: 0.5,[m
   },[m
   {[m
[31m-    id: 'gemini-2.5-flash-lite',[m
[32m+[m[32m    id: 'gemini-4-carbon',[m
     provider: 'Google',[m
[31m-    name: 'Gemini 2.5 Flash-Lite',[m
[31m-    tier: 1,[m
[32m+[m[32m    name: 'Gemini 4 Carbon',[m
[32m+[m[32m    tier: 3,[m
     price: {[m
[31m-      inputPerMillion: 0.1,[m
[31m-      outputPerMillion: 0.4,[m
[31m-      cachedInputPerMillion: 0.01,[m
[32m+[m[32m      inputPerMillion: 4,[m
[32m+[m[32m      outputPerMillion: 20,[m
[32m+[m[32m      cachedInputPerMillion: 0.2,[m
     },[m
     batchDiscount: 0.5,[m
   },[m
   {[m
[31m-    id: 'gemini-2.5-flash',[m
[32m+[m[32m    id: 'gemini-4-hydrogen',[m
     provider: 'Google',[m
[31m-    name: 'Gemini 2.5 Flash',[m
[32m+[m[32m    name: 'Gemini 4 Hydrogen',[m
     tier: 2,[m
     price: {[m
[31m-      inputPerMillion: 0.3,[m
[31m-      outputPerMillion: 2.5,[m
[31m-      cachedInputPerMillion: 0.03,[m
[32m+[m[32m      inputPerMillion: 1.5,[m
[32m+[m[32m      outputPerMillion: 7.5,[m
[32m+[m[32m      cachedInputPerMillion: 0.075,[m
     },[m
     batchDiscount: 0.5,[m
   },[m
   {[m
[31m-    id: 'gemini-2.5-pro',[m
[32m+[m[32m    id: 'gemini-3.5-flash-lite',[m
     provider: 'Google',[m
[31m-    name: 'Gemini 2.5 Pro',[m
[31m-    tier: 3,[m
[32m+[m[32m    name: 'Gemini 3.5 Flash-Lite',[m
[32m+[m[32m    tier: 1,[m
     price: {[m
[31m-      inputPerMillion: 1.25,[m
[31m-      outputPerMillion: 10,[m
[31m-      cachedInputPerMillion: 0.125,[m
[32m+[m[32m      inputPerMillion: 0.3,[m
[32m+[m[32m      outputPerMillion: 2.5,[m
[32m+[m[32m      cachedInputPerMillion: 0.03,[m
     },[m
     batchDiscount: 0.5,[m
   },[m
[36m@@ -175,7 +175,6 @@[m [mexport const MODELS: ListedModel[] = [[m
     price: {[m
       inputPerMillion: 0.15,[m
       outputPerMillion: 0.6,[m
[31m-        cachedInputPerMillion: 0.015,[m
     },[m
     batchDiscount: 0.5,[m
   },[m
[36m@@ -187,7 +186,6 @@[m [mexport const MODELS: ListedModel[] = [[m
     price: {[m
       inputPerMillion: 0.1,[m
       outputPerMillion: 0.1,[m
[31m-        cachedInputPerMillion: 0.01,[m
     },[m
     batchDiscount: 0.5,[m
   },[m
